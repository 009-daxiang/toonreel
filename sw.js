/* Public offline shell. Keep each installation path and release independent. */
const scope = new URL(self.registration.scope);
const release = '20261231sa19';
const catalogRelease = '20261124c1';
const accountRelease = '20261124ac1';
const navigationRelease = '20261124nav1';
const discoveryRelease = '20261124dis1';
const subtitleRelease = '202611281939cc1';
const playerRelease = '20261231pl4';
const discoveryAssets = ['css/discovery.css', 'css/player-layout.css', 'js/app.js', 'js/i18n.js'];
const heroArt = ['u06', 'u05', 'u08', 'u21'].map(id => '/assets/posters/' + id + '-hero.webp');
const cachePrefix = 'yt688-shell:' + scope.pathname + ':';
const cacheName = cachePrefix + release + ':' + catalogRelease + ':' + accountRelease + ':' + navigationRelease + ':' + discoveryRelease + ':' + playerRelease;
const publicDocuments = ['index.html', 'watch.html', 'download.html', 'privacy.html'];
const assets = [
  ...heroArt, 'css/discovery.css', 'css/player-layout.css', 'css/style.css', 'js/data.js', 'js/store.js', 'js/i18n.js', 'js/app.js', 'js/watch.js',
  'js/unlock-copy.js', 'js/ads.js', 'js/pwa.js', 'js/contact.js', 'js/theme.js',
  'js/analytics.js', 'js/share.js', 'js/download.js', 'js/geo-block.js', 'data/catalog.json', '/data/subtitles.json',
  'manifest.webmanifest', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png',
  '/js/landing.js', '/js/analytics.js', '/css/landing.css', '/js/store.js', '/js/i18n.js', '/js/theme.js', '/css/style.css'
];
const assetPaths = new Set(assets.map(path => new URL(path, scope).pathname));
const documentPaths = new Set(publicDocuments.map(path => new URL(path, scope).pathname));

const navigationAssets = ['css/style.css', 'css/landing.css', 'js/analytics.js', 'js/i18n.js', 'js/pwa.js'];

function versionFor(path) {
  if (documentPaths.has(path) || /\/(?:js\/(?:pwa|watch)\.js|css\/player-layout\.css)$/.test(path)) return playerRelease;
  if (path === '/data/subtitles.json') return subtitleRelease;
  if (heroArt.includes(path) || discoveryAssets.some(asset => path.endsWith('/' + asset))) return discoveryRelease;
  if (navigationAssets.some(asset => path.endsWith('/' + asset))) return navigationRelease;
  if (/\/(?:css\/style\.css|js\/(?:store|i18n|analytics|app|watch|landing|share|pwa)\.js)$/.test(path)) return accountRelease;
  return /\/(?:data\/catalog\.json|js\/data\.js)$/.test(path) ? catalogRelease : release;
}

function releaseKey(path) {
  const url = new URL(path, scope);
  if (/\.(js|css|json)$/.test(path) || heroArt.includes(path)) url.searchParams.set('v', versionFor(url.pathname));
  return url.href;
}

function mayStore(response) {
  return response.status === 200 && !response.redirected && response.type === 'basic' &&
    !/\b(?:no-store|private)\b/i.test(response.headers.get('Cache-Control') || '') &&
    response.headers.get('Vary') !== '*';
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await Promise.all([...documentPaths, ...assetPaths].map(async path => {
      const url = new URL(path, scope);
      url.searchParams.set('v', versionFor(url.pathname));
      const response = await fetch(url, { cache: 'reload', credentials: 'omit' });
      if (!response.ok || response.redirected) {
        throw new Error('Precache failed for ' + path + ' (HTTP ' + response.status + ')');
      }
      if (mayStore(response)) await cache.put(releaseKey(path), response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const stale = keys.filter(key => (key.startsWith(cachePrefix) && key !== cacheName) ||
      key === 'toonreel-v18-siteanalytics1');
    await Promise.all(stale.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || request.headers.has('Authorization')) return;
  const home = url.pathname === scope.pathname;
  const relative = url.pathname.slice(scope.pathname.length);
  const publicPage = home || documentPaths.has(url.pathname) ||
    (url.pathname.startsWith(scope.pathname) && /^drama\/u\d+\.html$/.test(relative));
  const asset = assetPaths.has(url.pathname);
  if (!publicPage && !asset) return;
  const key = releaseKey(home ? new URL('index.html', scope).pathname : url.pathname);
  // A different release must get its own script bytes. Leave unmatched URLs to the network.
  if (asset && url.href !== key) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (asset && !url.pathname.endsWith('catalog.json')) {
      const hit = await cache.match(key);
      if (hit) return hit;
    }
    try {
      // Revalidate HTML before saving it, so a fresh shell cannot cache an old catalog loader.
      const response = await (publicPage ? fetch(request, { cache: 'no-cache' }) : fetch(request));
      if (mayStore(response)) {
        const copy = response.clone();
        // Navigation query strings can contain campaign or share parameters. Do not persist
        // them in the response URL either; the static document is shared by all its links.
        const snapshot = publicPage && url.search ? new Response(copy.body, {
          status: copy.status, statusText: copy.statusText, headers: copy.headers
        }) : copy;
        await cache.put(key, snapshot);
      } else if (response.ok) {
        await cache.delete(key);
      }
      return response;
    } catch (error) {
      const hit = await cache.match(key);
      if (hit) return hit;
      throw error;
    }
  })());
});

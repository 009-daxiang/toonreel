/* ============================================================
   YT688 — ad monetization layer
   ------------------------------------------------------------
   Site is free-to-watch. Two independent monetization slots,
   both OFF until you fill in real credentials:

   1. PREROLL (video ad before each episode)
      → set preroll.vastTagUrl to a VAST 2.0/3.0/4.0 tag.
        VAST tags are what most networks give you: Adsterra,
        BidMachine, Galaksion, or a direct-sold campaign.
      → a light VAST parser picks the video file and plays it
        in the player (skippable, auto-continues the episode),
        firing the VAST impression/start/error pixels so the
        network actually records the ad.

   2. DISPLAY BANNERS (home + watch pages)
      → set banners.adsense.client + slot ids from AdSense.
        The AdSense loader script is injected automatically.
        (Other networks: override adBannerHtml() with their tag.)

   Developer preview: provider 'demo' shows placeholder ads.

   Revenue model (typical, entertainment/streaming traffic):
     display banners   ~$1–4 CPM (SEA), ~$4–10 (US/EU)
     video preroll     ~$3–15 CPM depending on geo + network
     → earnings = impressions / 1000 × CPM
   ============================================================ */

const SMARTLINK = 'https://asiafilm.org/4/2b66f01c239b08026b02194a784ae883'; /* Adsterra Smartlink — live */
const SMARTLINK_FREQ = 24 * 60 * 60 * 1000; /* one ad per visitor per 24h */

const AD_CONFIG = {
  /* developer preview only; 'none' = ads fully off */
  provider: 'none',

  preroll: {
    enabled: true,
    skipAfter: 5,                       /* seconds before Skip appears */
    vastTagUrl: 'https://funny-tooth.com/dLmlFnznd.GbN/v/ZoGuUA/SeQmS9NuDZvUol-klPxTsc-2uN/DykfzbMFTAchtANSzFYD0oOvTGM/yrM-Ql' /* HilltopAds VAST 3.0 — live */
  },

  banners: {
    enabled: true,
    adsense: {
      client: '',                       /* ← ca-pub-XXXXXXXXXXXXXXXX */
      slotHome: '',                     /* ← home banner slot id */
      slotWatch: ''                     /* ← watch page banner slot id */
    }
  }
};

/* SMARTLINK popup: retired — rewarded VAST unlock is the live ad format */

/* ============================================================
   PREROLL
   ============================================================ */

/* ---------- EPISODE UNLOCK: EP1-5 free; rewarded unlock batches of 10 ---------- */
const UNLOCK_FREE_EPS = 5;
const UNLOCK_BATCH = 10;
const FIRST_UNLOCK_KEY = 'toonreel:first_unlock';
const unlockKey = (id) => `toonreel:unlocked:${id}`;
function unlockedThrough(showId) {
  return parseInt(localStorage.getItem(unlockKey(showId)) || String(UNLOCK_FREE_EPS), 10);
}
function firstUnlockUsed() {
  return localStorage.getItem(FIRST_UNLOCK_KEY) === '1';
}
function markFirstUnlock() {
  localStorage.setItem(FIRST_UNLOCK_KEY, '1');
}
function grantUnlock(showId, throughEp) {
  localStorage.setItem(unlockKey(showId), String(Math.max(unlockedThrough(showId), throughEp)));
}
function episodeAccessible(showId, ep) {
  return ep <= UNLOCK_FREE_EPS || ep <= unlockedThrough(showId);
}
/* Every episode selection owns the gate, ad request and ad player until it is replaced. */
function episodeGate(show, ep, backEp, signal, onPlay, onBack) {
  if (episodeAccessible(show.id, ep)) { onPlay(false); return; }
  const player = document.getElementById('player');
  const from = unlockedThrough(show.id) + 1;
  const to = Math.min(show.episodes, ep + UNLOCK_BATCH - 1);
  const layer = document.createElement('div');
  layer.className = 'ad-layer ad-unlock';
  layer.innerHTML = `
    <div class="unlock-card" role="group" aria-labelledby="unlockTitle">
      <h3 id="unlockTitle"></h3><p class="unlock-range"></p>
      <p class="unlock-rules"></p>
      <button type="button" class="btn btn-primary" id="adUnlockBtn"></button>
      <button type="button" class="btn btn-ghost" id="adBackBtn"></button>
    </div>`;
  const unlock = layer.querySelector('#adUnlockBtn');
  const back = layer.querySelector('#adBackBtn');
  function translate() {
    layer.querySelector('h3').textContent = t('unlock_heading', { n: ep });
    layer.querySelector('.unlock-range').textContent = t('unlock_range', { from, to });
    layer.querySelector('.unlock-rules').textContent = t('unlock_rules');
    unlock.textContent = t(unlock.disabled ? 'unlock_loading' : firstUnlockUsed() ? 'unlock_ad' : 'unlock_first');
    back.textContent = t('unlock_back', { n: backEp });
  }
  translate();
  document.addEventListener('yt688:langchange', translate, { signal });
  player.appendChild(layer);
  signal.addEventListener('abort', () => layer.remove(), { once: true });
  back.addEventListener('click', onBack);
  unlock.addEventListener('click', async () => {
    if (unlock.disabled) return;
    unlock.disabled = true;
    translate();
    if (firstUnlockUsed() && AD_CONFIG.preroll.vastTagUrl) {
      const adShown = await vastPreroll(signal);
      if (signal.aborted) return;
      if (!adShown) {
        /* HilltopAds 无填充 → Adsterra Smartlink 兜底：打开合作站点一次即算完成解锁 */
        unlock.outerHTML = `<a id="adUnlockBtn" href="${SMARTLINK}" target="_blank" rel="noopener" ` +
          `style="display:block;text-align:center;padding:14px 16px;border:none;border-radius:12px;` +
          `background:linear-gradient(90deg,#16a34a,#8b5cf6);color:#fff;font-size:16px;font-weight:700;` +
          `text-decoration:none">打开合作站点完成解锁 · Open partner page</a>`;
        const link = layer.querySelector('#adUnlockBtn');
        link.addEventListener('click', () => {
          window.YTVisitorAnalytics?.track?.('smartlink_open');
          grantUnlock(show.id, to);
          markFirstUnlock();
          layer.remove();
          onPlay(true);
        });
        return;
      }
    }
    if (signal.aborted) return;
    grantUnlock(show.id, to);
    markFirstUnlock();
    layer.remove();
    onPlay(true);
  });
}

async function vastPreroll(signal) {
  const player = document.getElementById('player');
  let adData;
  try {
    adData = await resolveVastAd(AD_CONFIG.preroll.vastTagUrl, signal);
  } catch (error) {
    if (!signal.aborted) { window.YTVisitorAnalytics?.track?.('ad_nofill'); console.warn('[Player] Ad request failed; continuing playback.', error); }
    return false;
  }
  if (signal.aborted || !adData || !adData.mediaUrl) {
    /* VAST 返回无填充 → 按协议上报 303(no ad),平台才能正确记录请求 */
    fireVastErrors(adData && adData.errorUrls, 303);
    window.YTVisitorAnalytics?.track?.('ad_nofill');
    return false;
  }

  const adShown = await new Promise(resolve => {
    const layer = document.createElement('div');
    layer.className = 'ad-layer ad-video';
    layer.innerHTML = '<span class="ad-tag"></span><video class="ad-video-el" playsinline></video><button type="button" class="ad-skip" disabled></button>';
    const ad = layer.querySelector('video');
    const skip = layer.querySelector('button');
    let left = AD_CONFIG.preroll.skipAfter;
    function translate() {
      layer.querySelector('.ad-tag').textContent = t('ad_label');
      skip.textContent = left > 0 ? t('ad_skip_in', { n: left }) : t('ad_skip_now');
    }
    translate();
    const timer = setInterval(() => {
      left -= 1;
      skip.disabled = left > 0;
      translate();
      if (left <= 0) clearInterval(timer);
    }, 1000);
    let finished = false;
    let played = false;
    let reported = false;
    /* VAST impression + start tracking: fire once, only when playback truly starts */
    function reportShown() {
      if (reported) return;
      reported = true;
      adData.impressions.forEach(fireVastBeacon);
      adData.startUrls.forEach(fireVastBeacon);
    }
    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      signal.removeEventListener('abort', finish);
      document.removeEventListener('yt688:langchange', translate);
      ad.pause();
      ad.removeAttribute('src');
      ad.load();
      layer.remove();
      resolve(played);
    }
    document.addEventListener('yt688:langchange', translate);
    signal.addEventListener('abort', finish, { once: true });
    ad.addEventListener('ended', () => { if (!finished) window.YTVisitorAnalytics?.track?.('ad_complete'); finish(); }, { once: true });
    ad.addEventListener('error', () => {
      if (!finished) { fireVastErrors(adData.errorUrls, 503); window.YTVisitorAnalytics?.track?.('ad_error'); }
      if (!finished) console.warn('[Player] Ad media failed; continuing playback.', ad.error);
      finish();
    }, { once: true });
    if (adData.clickThrough) {
      ad.style.cursor = 'pointer';
      ad.addEventListener('click', () => window.open(adData.clickThrough, '_blank', 'noopener'));
    }
    skip.addEventListener('click', () => { if (!finished) window.YTVisitorAnalytics?.track?.('ad_skip'); finish(); });
    ad.src = adData.mediaUrl;
    player.appendChild(layer);
    const startPlayback = () => { if (!played) { played = true; reportShown(); window.YTVisitorAnalytics?.track?.('ad_play'); } };
    ad.play().then(startPlayback).catch(() => {
      if (finished) return;
      ad.muted = true;
      ad.play().then(startPlayback).catch(error => {
        if (!finished) { fireVastErrors(adData.errorUrls, 503); console.warn('[Player] Ad playback failed; continuing playback.', error); }
        finish();
      });
    });
  });
  return !!adShown;
}

/* ---------- VAST beacon helpers ----------
   A bare <video> playback never tells the network the ad ran: VAST requires
   firing the <Impression>/<Tracking event="start"> pixel URLs ourselves.
   Without them the platform records zero impressions (and zero revenue). */
function fireVastBeacon(url) {
  if (!url) return;
  try { new Image().src = url; } catch {}
}
function fireVastErrors(urls, code) {
  (urls || []).forEach(url => fireVastBeacon(url.replace('[ERRORCODE]', String(code))));
}

async function resolveVastAd(tagUrl, signal, depth = 0) {
  const response = await fetch(tagUrl, { cache: 'no-store', signal });
  if (!response.ok) throw Error(`Ad tag returned HTTP ${response.status}`);
  const doc = new DOMParser().parseFromString(await response.text(), 'application/xml');
  const urlsOf = (scope, tag) => [...scope.querySelectorAll(tag)].map(n => n.textContent.trim()).filter(Boolean);
  const startUrlsOf = (scope) => [...scope.querySelectorAll('Tracking')]
    .filter(n => (n.getAttribute('event') || '').toLowerCase() === 'start')
    .map(n => n.textContent.trim()).filter(Boolean);
  /* root-level <Error> pixels (outside any Ad/Wrapper) report chain-wide failures */
  const rootErrorUrls = () => [...doc.querySelectorAll('Error')]
    .filter(n => !n.closest('Ad') && !n.closest('Wrapper'))
    .map(n => n.textContent.trim()).filter(Boolean);
  if (depth < 2) {
    const wrapper = doc.querySelector('Wrapper VASTAdTagURI');
    if (wrapper) {
      const inner = await resolveVastAd(wrapper.textContent.trim(), signal, depth + 1);
      const wrapperNode = doc.querySelector('Wrapper');
      /* wrapper-level Error pixels cover the whole chain (incl. downstream no-fill) */
      const errorUrls = [...new Set(urlsOf(wrapperNode, 'Error').concat(rootErrorUrls()))];
      if (!inner || !inner.mediaUrl) {
        return { mediaUrl: null, impressions: [], startUrls: [], clickThrough: null, errorUrls };
      }
      return {
        mediaUrl: inner.mediaUrl,
        impressions: [...new Set(urlsOf(wrapperNode, 'Impression').concat(inner.impressions))],
        startUrls: [...new Set(startUrlsOf(wrapperNode).concat(inner.startUrls))],
        clickThrough: inner.clickThrough,
        errorUrls
      };
    }
  }
  const files = [...doc.querySelectorAll('Linear MediaFile')];
  const best = files.find(f => (f.getAttribute('type') || '').includes('mp4'))
           || files.find(f => (f.getAttribute('delivery') || 'progressive') === 'progressive')
           || files[0];
  if (!best) {
    return { mediaUrl: null, impressions: [], startUrls: [], clickThrough: null,
             errorUrls: rootErrorUrls() };
  }
  /* in a pod of several <Ad> nodes, only the ad actually played may report */
  const owner = best.closest('Ad') || doc;
  return {
    mediaUrl: best.textContent.trim(),
    impressions: urlsOf(owner, 'Impression'),
    startUrls: startUrlsOf(owner),
    clickThrough: owner.querySelector('ClickThrough')?.textContent.trim() || null,
    errorUrls: [...new Set(urlsOf(owner, 'Error').concat(rootErrorUrls()))]
  };
}

/* demo preroll (placeholder creative, skippable) */
function demoPreroll(onDone) {
  const player = document.getElementById('player');
  if (!player) { onDone(); return; }
  const total = 3;
  const layer = document.createElement('div');
  layer.className = 'ad-layer';
  layer.innerHTML = `
    <span class="ad-tag">${t('ad_label')}</span>
    <div class="ad-creative">
      <div class="ad-brand">Your Ad Here</div>
      <div class="ad-sub">${t('ad_demo_note')}</div>
    </div>
    <button class="ad-skip" disabled>${t('ad_skip_in', { n: total })}</button>`;
  player.appendChild(layer);
  const skip = layer.querySelector('.ad-skip');
  let left = total;
  const close = () => { layer.remove(); clearInterval(timer); onDone(); };
  const timer = setInterval(() => {
    left -= 1;
    if (left <= 0) { close(); return; }
    if (total - left >= 1) { skip.disabled = false; skip.textContent = t('ad_skip_now'); }
    else skip.textContent = t('ad_skip_in', { n: left });
  }, 1000);
  skip.addEventListener('click', () => { if (!skip.disabled) close(); });
}

/* ============================================================
   DISPLAY BANNERS
   ============================================================ */

let adsenseLoaded = false;
function loadAdsense(client) {
  if (adsenseLoaded) return;
  adsenseLoaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  s.crossOrigin = 'anonymous';
  document.head.appendChild(s);
}

function adBannerHtml(slotId) {
  const a = AD_CONFIG.banners;
  if (!a.enabled) return '';
  if (a.adsense.client && a.adsense[slotId]) {
    loadAdsense(a.adsense.client);
    return `<ins class="adsbygoogle ad-adsense" style="display:block"
      data-ad-client="${a.adsense.client}" data-ad-slot="${a.adsense[slotId]}"
      data-ad-format="auto" data-full-width-responsive="true"></ins>`;
    /* the (adsbygoogle = window.adsbygoogle || []).push({}) is issued
       by fillBanner() after the <ins> is in the DOM */
  }
  if (AD_CONFIG.provider === 'demo') {
    return `
      <div class="ad-banner-slot" data-slot="${slotId}">
        <span class="ad-tag">${t('ad_label')}</span>
        <span class="ad-banner-note">${t('ad_demo_note')}</span>
      </div>`;
  }
  /* TODO (other networks): return your banner tag for slotId here */
  return '';
}

function fillBanner(id, slotId) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = adBannerHtml(slotId);
  /* adsbygoogle push needs to run after the <ins> is in the DOM */
  try { (adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
}

/* ============================================================
   ADSTERRA DISPLAY BANNER (300x250) — 每页一个，位置：播放器下方
   （watch 页）或页脚上方（index 等无播放器页面）。沙箱 iframe
   挂载，规避 Adsterra 脚本的 document.write 限制。
   ============================================================ */
const ADSTERRA_BANNERS = {
  desktop: {
    key: '8f72de595a2ad974f99a6e26fe1a827c',
    src: 'https://bancadeltempoidea.org/22/8f72de595a2ad974f99a6e26fe1a827c',
    width: 300,
    height: 250
  },
  mobile: {
    key: '683567b57d68f89e53925d3f46c8ea02',
    src: 'https://bancadeltempoidea.org/22/683567b57d68f89e53925d3f46c8ea02',
    width: 320,
    height: 50
  }
};

function adsterraBannerNode() {
  const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
  const unit = vw < 640 ? ADSTERRA_BANNERS.mobile : ADSTERRA_BANNERS.desktop;
  const wrap = document.createElement('div');
  wrap.className = 'ad-banner-slot';
  wrap.style.cssText = 'margin:14px auto;text-align:center;max-width:' + (unit.width + 20) + 'px';
  const conf = JSON.stringify({
    key: unit.key, format: 'iframe',
    height: unit.height, width: unit.width, params: {}
  });
  const inner = '<scr' + 'ipt>atOptions = ' + conf + ';</scr' + 'ipt>' +
                '<scr' + 'ipt src="' + unit.src + '"></scr' + 'ipt>';
  const frame = document.createElement('iframe');
  frame.width = String(unit.width);
  frame.height = String(unit.height);
  frame.setAttribute('scrolling', 'no');
  frame.setAttribute('frameborder', '0');
  frame.setAttribute('title', 'advertisement');
  frame.style.cssText = 'border:0;display:block;margin:0 auto';
  /* setAttribute stores the raw string and escapes it itself; pre-escaping with
     &quot; here double-escapes, so the iframe parses a script src wrapped in
     literal quotes (a relative 404 URL) and the banner never loads. */
  frame.setAttribute('srcdoc', inner);
  wrap.appendChild(frame);
  return wrap;
}

function mountAdsterraBanners() {
  try {
    if (document.querySelector('.ad-banner-slot')) return;
    const player = document.getElementById('player');
    if (player) {
      player.insertAdjacentElement('afterend', adsterraBannerNode());
      return;
    }
    const footer = document.querySelector('footer');
    if (footer) footer.insertAdjacentElement('beforebegin', adsterraBannerNode());
  } catch (e) { console.warn('[Ads] banner mount skipped:', e); }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAdsterraBanners);
} else {
  mountAdsterraBanners();
}

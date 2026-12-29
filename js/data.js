/* Published catalog. Episode URLs and numbering match data/catalog.json. */
let SHOWS = [];

const posterCache = {};
function posterCacheClear() { for (const k of Object.keys(posterCache)) delete posterCache[k]; }

let GENRES = [];

function applyCatalog(cat) {
  SHOWS = cat.shows || [];
  SHOWS.forEach(s => {
    /* fill defaults so shows missing style fields still render */
    if (!Array.isArray(s.genres)) s.genres = [];
    if (!Array.isArray(s.colors) || s.colors.length < 2) s.colors = ['#7b2ff7', '#22d3ee'];
    if (!s.accent) s.accent = '#ffd166';
    if (!s.motif) s.motif = 'star';
  });
  GENRES = ['All', ...new Set(SHOWS.flatMap(s => s.genres))].filter(
    (g, i, a) => g === 'All' || a.indexOf(g) === i
  );
  posterCacheClear();
}
function videoUrlFor(show, episode) {
  return show.videos?.[episode - 1] || '';
}

function epTitle(show, episode) {
  return show.epTitles?.[episode - 1] || (typeof t === 'function' ? t('ep_n', { n: episode }) : `Episode ${episode}`);
}

/* ---------- Generated poster art (replace with real artwork) ---------- */

const MOTIFS = {
  moon: `<circle cx="150" cy="150" r="70" fill="rgba(255,255,255,.85)"/>
         <circle cx="178" cy="130" r="60" fill="{c1}" opacity=".9"/>
         <circle cx="96" cy="330" r="26" fill="rgba(255,255,255,.25)"/>
         <path d="M40 420 L110 300 L170 380 L220 320 L270 420 Z" fill="rgba(0,0,0,.35)"/>`,
  rose: `<path d="M150 90 C110 110 110 170 150 190 C190 170 190 110 150 90 Z" fill="rgba(255,255,255,.9)"/>
         <path d="M150 90 C130 110 130 165 150 190" stroke="{c1}" stroke-width="5" fill="none"/>
         <path d="M150 190 L150 330" stroke="rgba(255,255,255,.6)" stroke-width="7"/>
         <path d="M150 250 C120 235 105 250 95 265 C120 272 140 265 150 250 Z" fill="rgba(255,255,255,.5)"/>`,
  sword: `<path d="M150 60 L162 100 L162 300 L150 340 L138 300 L138 100 Z" fill="rgba(255,255,255,.92)"/>
          <rect x="110" y="300" width="80" height="14" rx="7" fill="{ac}"/>
          <rect x="143" y="314" width="14" height="50" rx="6" fill="rgba(255,255,255,.7)"/>
          <circle cx="150" cy="374" r="9" fill="{ac}"/>`,
  city: `<g fill="rgba(0,0,0,.5)"><rect x="30" y="260" width="46" height="160"/><rect x="86" y="210" width="40" height="210"/>
         <rect x="136" y="280" width="52" height="140"/><rect x="198" y="230" width="44" height="190"/><rect x="252" y="290" width="38" height="130"/></g>
         <g fill="{ac}" opacity=".9"><rect x="94" y="224" width="8" height="8"/><rect x="110" y="248" width="8" height="8"/><rect x="146" y="294" width="8" height="8"/>
         <rect x="168" y="316" width="8" height="8"/><rect x="206" y="244" width="8" height="8"/><rect x="222" y="276" width="8" height="8"/></g>
         <circle cx="150" cy="120" r="52" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="6"/>`,
  crown: `<path d="M80 200 L110 140 L150 190 L190 140 L220 200 L205 260 L95 260 Z" fill="rgba(255,255,255,.9)"/>
          <rect x="95" y="260" width="110" height="18" rx="6" fill="{ac}"/>
          <circle cx="110" cy="132" r="10" fill="{ac}"/><circle cx="150" cy="182" r="10" fill="{ac}"/><circle cx="190" cy="132" r="10" fill="{ac}"/>`,
  fangs: `<path d="M95 150 Q150 110 205 150 L195 230 Q150 260 105 230 Z" fill="rgba(255,255,255,.92)"/>
          <path d="M120 195 L132 250 L142 200 Z" fill="{ac}"/>
          <path d="M180 195 L168 250 L158 200 Z" fill="{ac}"/>
          <circle cx="122" cy="168" r="8" fill="#190a05"/><circle cx="178" cy="168" r="8" fill="#190a05"/>`,
  dragon: `<path d="M70 300 Q90 210 160 200 Q140 160 190 130 Q250 100 260 150 L230 160 Q220 190 180 210 Q230 240 220 300 L180 280 Q150 320 110 320 Z" fill="rgba(255,255,255,.88)"/>
           <circle cx="212" cy="146" r="8" fill="#3a2d00"/>
           <path d="M190 130 L175 95 L205 118 Z" fill="{ac}"/><path d="M225 138 L215 100 L245 128 Z" fill="{ac}"/>`,
  crack: `<path d="M150 80 L138 150 L165 170 L140 250 L168 268 L150 380" stroke="{ac}" stroke-width="7" fill="none"/>
          <path d="M138 150 L100 140" stroke="{ac}" stroke-width="5"/><path d="M140 250 L190 240" stroke="{ac}" stroke-width="5"/>
          <path d="M165 170 L205 150" stroke="{ac}" stroke-width="5"/>
          <circle cx="150" cy="230" r="70" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="3"/>`,
  paw: `<g fill="rgba(255,255,255,.9)"><ellipse cx="150" cy="220" rx="46" ry="40"/>
        <ellipse cx="98" cy="170" rx="17" ry="22" transform="rotate(-18 98 170)"/>
        <ellipse cx="132" cy="140" rx="17" ry="23"/><ellipse cx="168" cy="140" rx="17" ry="23"/>
        <ellipse cx="202" cy="170" rx="17" ry="22" transform="rotate(18 202 170)"/></g>
        <circle cx="150" cy="318" r="34" fill="none" stroke="{ac}" stroke-width="5"/>`,
  star: `<path d="M150 80 L172 156 L252 156 L188 202 L212 280 L150 234 L88 280 L112 202 L48 156 L128 156 Z" fill="rgba(255,255,255,.92)"/>
         <circle cx="70" cy="300" r="6" fill="#fff" opacity=".7"/><circle cx="230" cy="90" r="5" fill="#fff" opacity=".7"/>
         <circle cx="250" cy="310" r="7" fill="#fff" opacity=".7"/><circle cx="60" cy="120" r="5" fill="#fff" opacity=".7"/>`,
  heart: `<path d="M150 320 C60 250 70 160 120 150 C140 146 150 165 150 165 C150 165 160 146 180 150 C230 160 240 250 150 320 Z" fill="rgba(255,255,255,.92)"/>
          <path d="M118 190 Q150 220 182 190" stroke="{c1}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  circuit: `<g stroke="{ac}" stroke-width="5" fill="none" opacity=".95">
            <path d="M150 90 L150 160"/><path d="M100 200 L150 160 L200 200"/>
            <path d="M100 200 L100 260"/><path d="M200 200 L200 260"/><path d="M150 160 L150 240"/></g>
            <circle cx="150" cy="90" r="12" fill="{ac}"/><circle cx="100" cy="200" r="10" fill="#fff"/>
            <circle cx="200" cy="200" r="10" fill="#fff"/><circle cx="150" cy="240" r="14" fill="#fff"/>
            <g stroke="rgba(255,255,255,.35)" stroke-width="3" fill="none"><path d="M60 300 L120 300 L140 280"/><path d="M240 300 L180 300 L160 280"/></g>`
};

function posterSvg(show) {
  const motif = (MOTIFS[show.motif] || MOTIFS.star)
    .replaceAll('{c1}', show.colors[0]).replaceAll('{ac}', show.accent);
  const titleWords = show.title.split(' ');
  const line1 = titleWords.slice(0, Math.ceil(titleWords.length / 2)).join(' ');
  const line2 = titleWords.slice(Math.ceil(titleWords.length / 2)).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${show.colors[0]}"/><stop offset="1" stop-color="${show.colors[1]}"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".32" r=".75">
      <stop offset="0" stop-color="rgba(255,255,255,.35)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/>
    </radialGradient>
  </defs>
  <rect width="300" height="450" fill="url(#bg)"/>
  <rect width="300" height="450" fill="url(#glow)"/>
  ${motif}
  <rect y="360" width="300" height="90" fill="rgba(0,0,0,.55)"/>
  <text x="150" y="352" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" letter-spacing="3" fill="${show.accent}">AI ORIGINAL</text>
  <text x="150" y="398" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="${line2 ? 19 : 22}" fill="#fff">${escapeXml(line1)}</text>
  ${line2 ? `<text x="150" y="422" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="19" fill="#fff">${escapeXml(line2)}</text>` : ''}
</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function posterFor(show, size) {
  if (size === 'card' && show.posterCard) return show.posterCard;
  if (size === 'feature' && show.posterFeature) return show.posterFeature;
  if (show.poster) return show.poster; /* real artwork from admin */
  if (!posterCache[show.id]) posterCache[show.id] = posterSvg(show);
  return posterCache[show.id];
}

/* Surface catalogue failures without substituting a different show or movie. */
function showCatalogError(error) {
  console.error('[Catalog] Unable to load ' + new URL('data/catalog.json', document.baseURI), error);
  const language = new URLSearchParams(location.search).get('lang') || navigator.language.toLowerCase();
  const messages = {
    zh: ['片库加载失败，请重试。', '重新加载'], zht: ['片庫載入失敗，請重試。', '重新載入'],
    en: ['The catalog could not be loaded.', 'Try again'], id: ['Katalog gagal dimuat.', 'Coba lagi'],
    th: ['โหลดคลังซีรีส์ไม่สำเร็จ', 'ลองอีกครั้ง'], vi: ['Không tải được danh mục phim.', 'Thử lại'],
    ms: ['Katalog gagal dimuatkan.', 'Cuba lagi'], fil: ['Hindi na-load ang katalogo.', 'Subukan muli']
  };
  const key = /zh-(hant|tw|hk)/i.test(language) ? 'zht' : language.split('-')[0];
  const [message, retry] = messages[key] || messages.en;
  const notice = document.createElement('section');
  notice.className = 'catalog-error';
  notice.setAttribute('role', 'alert');
  const heading = document.createElement('p');
  heading.textContent = message;
  const button = document.createElement('button');
  button.className = 'btn btn-primary';
  button.textContent = retry;
  button.addEventListener('click', () => location.reload());
  notice.append(heading, button);
  document.querySelector('.nav').after(notice);
  document.querySelectorAll('main').forEach(main => { main.hidden = true; });
}

window.CATALOG_READY = (async () => {
  const response = await fetch('data/catalog.json?v=20261124c1', { cache: 'no-store' });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const catalog = await response.json();
  if (!Array.isArray(catalog.shows) || !catalog.shows.length) throw new Error('Missing or empty shows list');
  applyCatalog(catalog);
})();

/* Curated home features and the existing library, ranking and browsing views. */
const FEATURED_IDS = ['u06', 'u05', 'u08', 'u21'];
const PICK_IDS = ['u06', 'u05', 'u02', 'u38', 'u08', 'u03', 'u21', 'u11', 'u45'];
const LIST_LABELS = { editor: 'editor_picks', short: 'shortest_series', rating: 'high_rated' };
const VIEWS = ['home', 'rank', 'genres', 'mylist'];
let activeGenre = 'All';
let featuredIndex = 0;
let featuredShows = [];

function routeState() {
  const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
  const view = path === 'browse' ? 'genres' : path;
  return { view: VIEWS.includes(view) ? view : 'home', params: new URLSearchParams(query) };
}
function currentView() { return routeState().view; }

function editorialPicks() {
  const selected = PICK_IDS.map(showById).filter(Boolean);
  return selected.length ? selected : SHOWS.slice(0, 10);
}
function listShows(key) {
  if (key === 'short') return [...SHOWS].sort((a, b) => a.episodes - b.episodes);
  if (key === 'rating') return SHOWS.filter(show => Number.isFinite(show.rating)).sort((a, b) => b.rating - a.rating);
  return editorialPicks();
}
function route({ scroll = true } = {}) {
  const { view, params } = routeState();
  document.querySelectorAll('.view').forEach(section => { section.hidden = section.id !== 'view-' + view; });
  document.querySelectorAll('[data-view]').forEach(link => {
    const active = link.dataset.view === view;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (scroll) window.scrollTo(0, 0);
  if (view === 'home') buildContinue();
  if (view === 'rank') renderRank(params.get('list'));
  if (view === 'genres') buildBrowse();
  if (view === 'mylist') renderMyList();
}
window.addEventListener('hashchange', () => route());

const playIcon = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5l12 7-12 7z"/></svg>';

function buildHero() {
  featuredShows = FEATURED_IDS.map(showById).filter(Boolean);
  document.getElementById('hero').hidden = !featuredShows.length;
  if (!featuredShows.length) return;
  featuredIndex = Math.min(featuredIndex, featuredShows.length - 1);
  document.getElementById('heroDots').innerHTML = featuredShows.map((show, index) => {
    const title = escapeMarkup(displayShowTitle(show));
    return `<button type="button" data-i="${index}" title="${title}"
      aria-label="${title}" aria-controls="heroSlides" aria-pressed="${index === featuredIndex}">
      <img src="${escapeMarkup(posterFor(show, 'card'))}" alt="" width="50" height="36">
    </button>`;
  }).join('');
  renderFeature();
}

function renderFeature() {
  const show = featuredShows[featuredIndex];
  const resume = getResumeEpisode(show);
  const slide = document.querySelector('#heroSlides .hero-slide');
  slide.dataset.show = show.id;
  const picture = slide.querySelector('.hero-cover');
  const source = '/assets/posters/' + encodeURIComponent(show.id) + '-hero.webp?v=20261124dis1';
  if (picture.getAttribute('src') !== source) picture.src = source;
  slide.querySelector('[data-feature-genres]').textContent = trGenres(show);
  slide.querySelector('[data-feature-count]').textContent = show.episodes + ' ' + t('eps_total');
  slide.querySelector('[data-feature-title]').textContent = displayShowTitle(show);
  slide.querySelector('[data-feature-hook]').textContent = displayShowTagline(show);
  const play = slide.querySelector('[data-feature-play]');
  play.href = watchUrl(show, resume || 1, { play: true });
  play.querySelector('span').textContent = resume
    ? t('resume_now') + ' · ' + t('episode_number', { n: resume })
    : t('watch_episode', { n: 1 });
  slide.querySelector('[data-feature-details]').href = showDetailsUrl(show);
  document.querySelectorAll('#heroDots button').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === featuredIndex));
  });
}
document.getElementById('heroDots').addEventListener('click', event => {
  const button = event.target.closest('button[data-i]');
  if (!button) return;
  featuredIndex = Number(button.dataset.i);
  renderFeature();
});

function updateStoryShelves() {
  for (const card of document.querySelectorAll('[data-story-id]')) {
    const show = showById(card.dataset.storyId);
    card.hidden = !show;
    if (!show) {
      console.warn('[Discovery] Shelved series absent from catalog:', card.dataset.storyId);
      continue;
    }
    const title = displayShowTitle(show);
    card.querySelector('h3').textContent = title;
    card.querySelector('.story-copy p').textContent = displayShowTagline(show);
    card.querySelector('.story-count').textContent = show.episodes + ' ' + t('eps_short');
    card.querySelector('.story-link').href = watchUrl(show, 1);
    const button = card.querySelector('[data-fav]');
    const saved = isFav(show.id);
    button.hidden = false;
    button.setAttribute('aria-label', t('add_list') + ' · ' + title);
    button.setAttribute('aria-pressed', String(saved));
    button.classList.toggle('on', saved);
    button.innerHTML = heartIcon(saved);
  }
}

function buildContinue() {
  const strip = document.getElementById('resumeStrip');
  const section = document.getElementById('continueSection');
  const entries = Object.entries(getProgress()).map(([id, progress]) => {
    const show = showById(id);
    return show && { show, progress, episode: getResumeEpisode(show, progress) };
  }).filter(entry => entry && entry.episode !== null).sort((a, b) => b.progress.ts - a.progress.ts);
  strip.hidden = !entries.length;
  section.hidden = entries.length < 2;
  if (!entries.length) {
    strip.replaceChildren();
    document.getElementById('continueRail').replaceChildren();
    return;
  }
  const { show, episode } = entries[0];
  strip.innerHTML = `<img class="resume-cover" src="${escapeMarkup(posterFor(show, 'card'))}" alt="">
    <div class="resume-copy"><span>${t('resume_now')}</span><strong>${escapeMarkup(displayShowTitle(show))}</strong></div>
    <a class="btn btn-primary resume-action" href="${watchUrl(show, episode, { play: true })}">${playIcon}${t('watch_episode', { n: episode })}</a>`;
  document.getElementById('continueRail').innerHTML = entries.slice(1, 10)
    .map(entry => cardHtml(entry.show, { continue: true })).join('');
}

function buildBrowse() {
  const chips = document.getElementById('genreChips');
  chips.innerHTML = GENRES.map(genre => `<button type="button" class="chip ${genre === activeGenre ? 'on' : ''}"
    data-genre="${escapeMarkup(genre)}" aria-pressed="${genre === activeGenre}">${escapeMarkup(genre === 'All' ? t('f_all') : trGenre(genre))}</button>`).join('');
  document.getElementById('showGrid').innerHTML = SHOWS.map(show => cardHtml(show)).join('');
  applyGenre();
}
function applyGenre() {
  let count = 0;
  document.querySelectorAll('#showGrid .card').forEach(card => {
    const match = activeGenre === 'All' || showById(card.dataset.id).genres.includes(activeGenre);
    card.classList.toggle('show', match);
    if (match) count++;
  });
  document.getElementById('emptyGridNote').classList.toggle('show', count === 0);
}
document.getElementById('genreChips').addEventListener('click', event => {
  const chip = event.target.closest('[data-genre]');
  if (!chip) return;
  activeGenre = chip.dataset.genre;
  document.querySelectorAll('#genreChips [data-genre]').forEach(button => {
    button.classList.toggle('on', button === chip);
    button.setAttribute('aria-pressed', String(button === chip));
  });
  applyGenre();
});

function renderRank(key) {
  const selected = Object.hasOwn(LIST_LABELS, key) ? key : 'editor';
  document.getElementById('rankTabs').innerHTML = Object.entries(LIST_LABELS).map(([name, label]) =>
    `<a class="chip ${selected === name ? 'on' : ''}" href="#/rank?list=${name}" ${name === selected ? 'aria-current="true"' : ''}>${t(label)}</a>`
  ).join('');
  document.getElementById('rankList').innerHTML = listShows(selected).map((show, index) =>
    `<a class="rank-row" href="${watchUrl(show, 1)}">
      <span class="rank-no ${index < 3 ? 'top' : ''}">${index + 1}</span>
      <img src="${escapeMarkup(posterFor(show, 'card'))}" alt="" loading="lazy">
      <span class="rank-info">
        <span class="rank-title">${escapeMarkup(displayShowTitle(show))}</span>
        <span class="rank-genres">${escapeMarkup(trGenres(show))} · ${show.episodes} ${t('eps_total')}</span>
        <span class="rank-meta">${selected === 'rating' ? `<span class="stars">★ ${show.rating.toFixed(1)}</span>` : ''}
        <span>${show.status === 'Completed' ? t('status_completed') : t('status_ongoing')}</span></span>
      </span><span class="play-mini" aria-hidden="true">${playIcon}</span>
    </a>`).join('');
}
function renderMyList() {
  const favorites = getFavs().map(showById).filter(Boolean);
  document.getElementById('myGrid').innerHTML = favorites.map(show => cardHtml(show)).join('');
  document.getElementById('emptyMyNote').classList.toggle('show', !favorites.length);
  const history = Object.entries(getProgress())
    .map(([id, progress]) => ({ show: showById(id), progress }))
    .filter(({ show, progress }) => show && Number.isInteger(progress.ep) && progress.ep >= 1 && progress.ep <= show.episodes)
    .sort((a, b) => b.progress.ts - a.progress.ts);
  document.getElementById('historyList').innerHTML = history.map(({show, progress}) => {
    const resume = getResumeEpisode(show, progress);
    const seconds = Math.floor(Math.max(0, Number(progress.seconds) || 0));
    const clock = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    const position = progress.completed || progress.pct >= 1 ? t('viewer_finished') : clock;
    return `<a class="viewer-history-row" href="${watchUrl(show, resume ?? progress.ep, {play:true})}">
      <img src="${escapeMarkup(posterFor(show, 'card'))}" alt="" loading="lazy">
      <span><strong>${escapeMarkup(displayShowTitle(show))}</strong>
      <small>${t('episode_number', {n:progress.ep})} · ${position}</small></span>${playIcon}</a>`;
  }).join('');
  document.getElementById('emptyHistoryNote').classList.toggle('show', !history.length);
}

const libraryTabs = document.querySelector('.viewer-library-tabs');
libraryTabs.addEventListener('click', event => {
  const tab = event.target.closest('[data-library-tab]');
  if (!tab) return;
  for (const button of libraryTabs.querySelectorAll('button')) {
    const active = button === tab;
    button.setAttribute('aria-pressed', String(active));
    button.classList.toggle('on', active);
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
});

window.addEventListener('viewer:change', () => {
  // Personal shelves and hearts also change when switching or leaving an account.
  renderMyList();
  buildContinue();
  if (featuredShows.length) renderFeature();
  document.querySelectorAll('[data-fav]').forEach(button => {
    const saved = isFav(button.dataset.fav);
    button.classList.toggle('on', saved);
    button.setAttribute('aria-pressed', String(saved));
    button.innerHTML = heartIcon(saved);
  });
});

const searchInput = document.getElementById('searchInput');
const searchDrop = document.getElementById('searchDrop');
function searchKey(value) { return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''); }
function updateSearch() {
  const query = searchKey(searchInput.value.trim());
  if (!query) { searchDrop.classList.remove('open'); return; }
  const hits = SHOWS.filter(show => showSearchTerms(show).some(value => searchKey(value).includes(query))).slice(0, 8);
  searchDrop.innerHTML = hits.length ? hits.map(show =>
    `<a href="${watchUrl(show, 1)}"><img src="${escapeMarkup(posterFor(show, 'card'))}" alt="">
    <span><span class="st">${escapeMarkup(displayShowTitle(show))}</span><br>
    <span class="sg">${escapeMarkup(trGenres(show))} · ${show.episodes} ${t('eps_total')}</span></span></a>`).join('') :
    `<div class="none" role="status">${escapeMarkup(t('no_results', { q: searchInput.value }))}</div>`;
  searchDrop.classList.add('open');
}
searchInput.addEventListener('input', updateSearch);
document.querySelector('.search-wrap').addEventListener('keydown', event => {
  if (event.isComposing || !searchDrop.classList.contains('open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    searchDrop.classList.remove('open');
    searchInput.focus();
    return;
  }
  const links = [...searchDrop.querySelectorAll('a')];
  if (!links.length) return;
  if (event.key === 'Enter' && event.target === searchInput) {
    event.preventDefault(); links[0].click();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const index = links.indexOf(document.activeElement);
    const next = index < 0 ? (event.key === 'ArrowDown' ? 0 : links.length - 1) :
      (index + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
    links[next].focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.search-wrap')) searchDrop.classList.remove('open');
});
document.querySelector('.search-wrap').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) searchDrop.classList.remove('open');
});

function refreshCatalog() {
  // Keep the published story links visible if the language changes while the catalog is loading.
  if (!SHOWS.length) return;
  buildHero();
  updateStoryShelves();
  route({ scroll: false });
  if (searchDrop.classList.contains('open')) updateSearch();
}
initLang(() => {
  refreshCatalog();
  window.BizContact?.remount();
});
window.CATALOG_READY.then(() => {
  refreshCatalog();
  fillBanner('adSlotHome', AD_CONFIG.banners.home);
}, showCatalogError);
window.addEventListener('pageshow', event => { if (event.persisted) refreshCatalog(); });

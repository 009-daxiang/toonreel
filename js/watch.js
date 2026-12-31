/* ============================================================
   ToonReel — watch page logic
   ============================================================ */

const params = new URLSearchParams(location.search);
let show, currentEp; /* resolved in boot(), after the catalog loads */

const player = document.getElementById('player');
const autoNext = document.getElementById('autoNext');
const playerError = document.getElementById('playerError');
const prevBtn = document.getElementById('prevBtn');
const exitFsBtn = document.getElementById('exitFsBtn');
const video = document.getElementById('video');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const muteBtn = document.getElementById('muteBtn');
const muteIcon = document.getElementById('muteIcon');
const muteWave = document.getElementById('muteWave');
const progress = document.getElementById('progress');
const tCur = document.getElementById('tCur');
const tDur = document.getElementById('tDur');
const nextBtn = document.getElementById('nextBtn');
const fsBtn = document.getElementById('fsBtn');
const tapZone = document.getElementById('tapZone');
const discIcon = document.getElementById('discIcon');
const epList = document.getElementById('epList');
const episodeSelect = document.getElementById('episodeSelect');

const PLAY_PATH = 'M8 5l12 7-12 7z';
const PAUSE_PATH = 'M7 5h4v14H7zM13 5h4v14h-4z';

/* ---------- page info ---------- */
function renderInfo() {
  const title = displayShowTitle(show);
  document.title = `${title} — YT688`;
  const sb = document.getElementById('shareBtn');
  if (sb) { sb.dataset.shareTitle = title; sb.dataset.shareId = show.id; }
  const statuses = { Completed: 'status_completed', Ongoing: 'status_ongoing' };
  const statusKey = Object.hasOwn(statuses, show.status) ? statuses[show.status] : null;
  document.getElementById('badges').innerHTML = `
    <span class="pill">${t('ai_original')}</span>
    ${show.badge ? `<span class="pill ghost">${escapeMarkup(badgeLabel(show.badge))}</span>` : ''}
    ${statusKey ? `<span class="pill ghost">${t(statusKey)}</span>` : ''}`;
  document.getElementById('showTitle').textContent = title;
  document.getElementById('showTagline').textContent = displayShowTagline(show);
  document.getElementById('showStats').innerHTML = `
    ${Number.isFinite(show.rating) ? `<span><b>⭐ ${show.rating.toFixed(1)}</b> ${t('rating')}</span>` : ''}
    <span>${show.episodes} ${t('eps_total')}</span>
    ${show.genres.length ? `<span>${escapeMarkup(trGenres(show))}</span>` : ''}
    ${show.year ? `<span>${escapeMarkup(show.year)}</span>` : ''}`;
  document.getElementById('showDesc').textContent = displayShowDesc(show);
  document.getElementById('epCount').textContent = `· ${show.episodes} ${t('eps_total')}`;
  document.getElementById('freeHint').textContent = t('free_with_ads');
  updateFavBtns();
  updateControlLabels();
}

function updateFavBtns() {
  const fav = isFav(show.id);
  document.getElementById('favBtn').innerHTML = heartIcon(fav);
  document.getElementById('favBtn').classList.toggle('on', fav);
  document.getElementById('favBtn').style.color = fav ? '#fb5c8d' : '#fff';
  const infoFav = document.getElementById('infoFav');
  infoFav.innerHTML = `${heartIcon(fav)}&nbsp;${fav ? t('in_list') : t('add_list')}`;
}

async function toggleWatchFavorite() {
  if (!show) return;
  const saved = toggleFav(show.id);
  if (saved === null) return;
  updateFavBtns();
  const epoch = ViewerAccount.epoch;
  const [result] = await Promise.allSettled([ViewerAccount.favoriteWrite(show.id)]);
  if (result.status === 'fulfilled' && epoch === ViewerAccount.epoch) {
    showToast(saved ? t('added_list') : t('removed_list'));
  }
}
document.getElementById('favBtn').addEventListener('click', toggleWatchFavorite);
document.getElementById('infoFav').addEventListener('click', toggleWatchFavorite);
/* share button handled by js/share.js (multi-channel modal) */

/* ---------- episode list ---------- */
function renderEpisodes() {
  const fragment = document.createDocumentFragment();
  const options = document.createDocumentFragment();
  for (let ep = 1; ep <= show.episodes; ep++) {
    const btn = document.createElement('button');
    const label = 'ep_free';
    btn.className = 'ep-item';
    btn.dataset.ep = ep;
    btn.innerHTML = '<span class="num"></span><span class="et"><span class="name"></span><span class="sub"></span></span>';
    btn.querySelector('.num').textContent = ep;
    const title = epTitle(show, ep);
    const status = t(label);
    btn.querySelector('.name').textContent = title;
    btn.querySelector('.sub').textContent = status;
    const episodeNumber = t('ep_n', { n: ep });
    const optionTitle = title === episodeNumber ? title : `${episodeNumber} · ${title}`;
    options.appendChild(new Option(`${optionTitle} · ${status}`, ep));
    fragment.appendChild(btn);
  }
  epList.replaceChildren(fragment);
  episodeSelect.replaceChildren(options);
  episodeSelect.disabled = false;
  updateEpisodeSelection();
}
function updateEpisodeSelection() {
  const previous = epList.querySelector('.current');
  previous?.classList.remove('current');
  previous?.removeAttribute('aria-current');
  const selected = epList.querySelector(`[data-ep="${currentEp}"]`);
  selected?.classList.add('current');
  selected?.setAttribute('aria-current', 'true');
  episodeSelect.value = String(currentEp);
  const currentTitle = hudText();
  document.getElementById('watchEpisodeTitle').textContent = currentTitle;
  document.getElementById('hudEpNum').textContent = currentTitle;
}
episodeSelect.addEventListener('change', () => selectEp(Number(episodeSelect.value)));
epList.addEventListener('click', event => {
  const btn = event.target.closest('[data-ep]');
  if (btn) selectEp(Number(btn.dataset.ep));
});

function selectEp(ep) {
  if (ep === currentEp || ep < 1 || ep > show.episodes) return;
  currentEp = ep;
  loadEp(true);
}

function updateUrl() {
  const url = new URL(location.href);
  url.searchParams.set('id', show.id);
  url.searchParams.set('ep', currentEp);
  history.replaceState(null, '', url);
}

/* ---------- player ---------- */
function hudText() {
  const label = t('ep_label', { n: currentEp });
  const name = epTitle(show, currentEp);
  return name === t('ep_n', { n: currentEp }) ? label : `${label} · ${name}`;
}

let loadVersion = 0;
let episodeController;
let activeMedia = null;
let lastPlayableEp;
let playerErrorKey = null;

function loadEp(autoplay) {
  savePlaybackPosition(true);
  stopWatchClock();
  const version = ++loadVersion;
  if (episodeController) episodeController.abort();
  episodeController = new AbortController();
  activeMedia = null;
  clearSubtitleTrack();
  updateCcButton();
  video.pause();
  hideTapToPlay();
  playerError.hidden = true;
  playerErrorKey = null;
  setPlayingUI(false);
  updateUrl();
  updateEpisodeSelection();
  document.getElementById('shareBtn').dataset.shareEpisode = currentEp;
  highlightNavBtns();

  const source = videoUrlFor(show, currentEp);
  player.classList.remove('is-gated');
  playBtn.disabled = !source;
  video.poster = posterFor(show, 'feature');
  progress.value = 0;
  tCur.textContent = tDur.textContent = '0:00';
  if (!source && video.hasAttribute('src')) {
    video.removeAttribute('src');
    video.load();
  }
  if (!source) {
    reportPlayerError('episode_unavailable', new Error('Episode has no video URL in the published catalog'), null);
    return;
  }
  lastPlayableEp = currentEp;
  const saved = getProgress()[show.id];
  activeMedia = {
    episode: currentEp, ownerEpoch: ViewerAccount.epoch,
    resume: saved?.ep === currentEp && !saved.completed && saved.pct < 1 ? saved : null,
    ready: false, started: false, completed: false,
    watchedMs: 0, clockStart: null, engaged: false, lastSave: 0
  };
  video.src = source;
  video.load();
  applySubtitles();
  /* free-TV ad gate: resolves after this playback's ad slot (if any) is done */
  playbackAdGate(episodeController.signal).then(() => {
    if (version !== loadVersion) return;
    playBtn.disabled = false;
    if (autoplay) playVideo();
    else showTapToPlay();
  });
}

video.addEventListener('loadedmetadata', () => {
  if (!activeMedia || !Number.isFinite(video.duration)) return;
  const saved = activeMedia.resume;
  if (saved) {
    const seconds = Number.isFinite(saved.seconds) && saved.seconds > 0 ? saved.seconds : saved.pct * video.duration;
    if (seconds > 0 && seconds < video.duration) video.currentTime = seconds;
    activeMedia.resume = null;
  }
  activeMedia.ready = true;
});

function savePlaybackPosition(force = false) {
  const media = activeMedia;
  if (!media?.ready || media.ownerEpoch !== ViewerAccount.epoch || !media.started || media.completed || !Number.isFinite(video.duration) ||
      video.duration <= 0 || video.currentTime <= 0) return;
  const now = performance.now();
  if (!force && now - media.lastSave < 2000) return;
  if (video.currentTime === media.lastSavedSeconds) {
    if (force) ViewerAccount.flushProgress(show.id);
    return;
  }
  media.lastSave = now;
  media.lastSavedSeconds = video.currentTime;
  saveProgress(show.id, media.episode, video.currentTime / video.duration, video.currentTime, false, force);
}

function sampleWatchClock() {
  const media = activeMedia;
  if (!media || media.clockStart === null || media.engaged) return;
  const now = performance.now();
  media.watchedMs += now - media.clockStart;
  media.clockStart = now;
  if (media.watchedMs >= 10000) {
    media.engaged = true;
    window.YTVisitorAnalytics?.trackEpisode?.('watch10', { show: show.id, episode: media.episode });
    window.PWA.markEngaged();
  }
}
function stopWatchClock() {
  sampleWatchClock();
  if (activeMedia) activeMedia.clockStart = null;
}
video.addEventListener('playing', () => {
  const media = activeMedia;
  if (!media || video.paused || video.seeking) return;
  if (media.completed) {
    media.completed = false;
    media.started = false;
    media.watchedMs = 0;
    media.engaged = false;
  }
  if (media.clockStart === null) media.clockStart = performance.now();
  if (!media.started) {
    media.started = true;
    YTAnalytics.track('play', { show: show.id, ep: media.episode });
    window.YTVisitorAnalytics?.trackEpisode?.('start', { show: show.id, episode: media.episode });
  }
});
['pause', 'waiting', 'seeking', 'ended'].forEach(event => video.addEventListener(event, stopWatchClock));
video.addEventListener('pause', () => savePlaybackPosition(true));
window.addEventListener('viewer:leaving', () => { savePlaybackPosition(true); stopWatchClock(); });
window.addEventListener('pageshow', event => {
  if (event.persisted && activeMedia?.started && !video.paused && !video.seeking && video.readyState >= 3) {
    activeMedia.clockStart = performance.now();
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) savePlaybackPosition(true); });

function reportPlayerError(key, error, src = video.currentSrc || video.src) {
  playerErrorKey = key;
  console.error('[Player]', { show: show?.id, episode: currentEp, src, error }, error?.name, error?.message || error?.code);
  playerError.textContent = t(key);
  playerError.hidden = false;
}

function playVideo() {
  if (!activeMedia) return;
  const version = loadVersion;
  return video.play().catch(error => {
    if (version !== loadVersion || error.name === 'AbortError') {
      console.debug('[Player] Playback interrupted', { version, currentVersion: loadVersion, error });
      return;
    }
    showTapToPlay();
    if (error.name !== 'NotAllowedError') reportPlayerError('play_failed', error);
  });
}

/* Register once: changing episodes must not accumulate completion handlers. */
video.addEventListener('ended', () => {
  if (!activeMedia || activeMedia.ownerEpoch !== ViewerAccount.epoch || !video.ended) return;
  activeMedia.completed = true;
  saveProgress(show.id, currentEp, 1, video.duration, true);
  YTAnalytics.track('complete', { show: show.id, ep: currentEp });
  if (autoNext.getAttribute('aria-pressed') !== 'true') return;
  if (currentEp < show.episodes) goNext();
  else startNextShowCountdown(); /* finale — binge straight into the next series */
});

/* ---------- binge next show (auto-play the next series after the finale) ---------- */
const NEXT_SHOW_DELAY = 5; /* seconds shown on the countdown card */
let nextShowTimer = null;

function pickNextShow() {
  const idx = SHOWS.indexOf(show);
  if (idx === -1 || SHOWS.length < 2) return null;
  const fromGenres = Array.isArray(show.genres) ? show.genres : [];
  let fallback = null;
  for (let step = 1; step < SHOWS.length; step++) {
    const cand = SHOWS[(idx + step) % SHOWS.length];
    if (!cand || cand.id === show.id) continue;
    if (!fallback) fallback = cand;
    const g = Array.isArray(cand.genres) ? cand.genres : [];
    if (fromGenres.length && g.some(genre => fromGenres.includes(genre))) return cand;
  }
  return fallback;
}

function clearNextShowCountdown() {
  if (nextShowTimer) { clearInterval(nextShowTimer); nextShowTimer = null; }
  document.getElementById('nextShowCard')?.remove();
}

/* card styles ship with the player script so the css release stays untouched */
if (!document.getElementById('nextShowCardStyle')) {
  const nscStyle = document.createElement('style');
  nscStyle.id = 'nextShowCardStyle';
  nscStyle.textContent = `
#nextShowCard{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);width:min(92%,560px);z-index:40;border-radius:14px;padding:12px;background:rgba(10,10,14,.92);border:1px solid rgba(255,255,255,.14);box-shadow:0 12px 40px rgba(0,0,0,.5);backdrop-filter:blur(8px)}
.nsc-inner{display:flex;gap:12px;align-items:center}
.nsc-poster{width:64px;height:96px;object-fit:cover;border-radius:8px;flex:none}
.nsc-copy{display:flex;flex-direction:column;gap:4px;min-width:0}
.nsc-label{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#ffd166}
.nsc-title{font-size:15px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nsc-meta{font-size:12px;color:rgba(255,255,255,.6)}
.nsc-actions{margin-left:auto;display:flex;flex-direction:column;gap:6px;flex:none}
.nsc-btn{border:none;border-radius:999px;padding:8px 14px;font-size:13px;cursor:pointer;white-space:nowrap}
.nsc-go{background:linear-gradient(135deg,#e50914,#ff4d4d);color:#fff;font-weight:600}
.nsc-cancel{background:rgba(255,255,255,.12);color:#fff}
@media (max-width:560px){#nextShowCard{bottom:56px}.nsc-inner{flex-wrap:wrap}.nsc-actions{margin-left:0;flex-direction:row;width:100%}.nsc-go,.nsc-cancel{flex:1;text-align:center}}`;
  document.head.appendChild(nscStyle);
}

function nextShowUrl(next) {
  const url = new URL('watch.html', location.href);
  url.searchParams.set('id', next.id);
  url.searchParams.set('ep', '1');
  url.searchParams.set('autoplay', '1');
  const lang = params.get('lang');
  if (lang) url.searchParams.set('lang', lang);
  return url.pathname + url.search;
}

function startNextShowCountdown() {
  clearNextShowCountdown();
  const next = pickNextShow();
  if (!next) return;
  const url = nextShowUrl(next);
  const card = document.createElement('div');
  card.id = 'nextShowCard';
  card.innerHTML = `
    <div class="nsc-inner">
      <img class="nsc-poster" src="${escapeMarkup(posterFor(next))}" alt="">
      <div class="nsc-copy">
        <span class="nsc-label">${escapeMarkup(t('next_show'))}</span>
        <strong class="nsc-title">${escapeMarkup(displayShowTitle(next))}</strong>
        <span class="nsc-meta">${next.episodes} ${escapeMarkup(t('eps_total'))}</span>
      </div>
      <div class="nsc-actions">
        <button class="nsc-btn nsc-go" type="button"></button>
        <button class="nsc-btn nsc-cancel" type="button">${escapeMarkup(t('cancel'))}</button>
      </div>
    </div>`;
  card.querySelector('.nsc-go').addEventListener('click', () => { location.href = url; });
  card.querySelector('.nsc-cancel').addEventListener('click', clearNextShowCountdown);
  player.appendChild(card);
  let left = NEXT_SHOW_DELAY;
  const label = card.querySelector('.nsc-go');
  const paintLabel = () => { label.textContent = t('next_show_play', { n: left }); };
  paintLabel();
  nextShowTimer = setInterval(() => {
    left -= 1;
    if (left <= 0) { location.href = url; return; }
    paintLabel();
  }, 1000);
  /* Rewatching the finale (or any new playback) cancels the pending jump. */
  video.addEventListener('play', clearNextShowCountdown, { once: true });
}
autoNext.addEventListener('click', () => {
  const enabled = autoNext.getAttribute('aria-pressed') !== 'true';
  autoNext.setAttribute('aria-pressed', String(enabled));
  store.set('autonext', enabled);
});

function highlightNavBtns() {
  nextBtn.disabled = currentEp >= show.episodes;
  prevBtn.disabled = currentEp <= 1;
}

prevBtn.addEventListener('click', goPrev);
nextBtn.addEventListener('click', goNext);
function goNext() { if (show && currentEp < show.episodes) selectEp(currentEp + 1); }
function goPrev() { if (show && currentEp > 1) selectEp(currentEp - 1); }

/* ---------- subtitles (translated VTT per episode) ---------- */
const SUB_RELEASE = '202611281939cc1';
const SUB_LABEL = { en: 'English', th: 'ไทย', vi: 'Tiếng Việt', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu', fil: 'Filipino' };
const SUB_STATUS = {
  en: ['Off', 'No translated subtitles for this episode', 'Subtitles failed to load. Tap CC to retry.'],
  zh: ['关闭', '本集没有外挂字幕', '字幕加载失败，点 CC 重试'],
  zht: ['關閉', '本集沒有外掛字幕', '字幕載入失敗，點 CC 重試'],
  th: ['ปิด', 'ตอนนี้ไม่มีคำบรรยายแปล', 'โหลดคำบรรยายไม่สำเร็จ แตะ CC เพื่อลองอีกครั้ง'],
  vi: ['Tắt', 'Tập này chưa có phụ đề dịch', 'Không tải được phụ đề. Nhấn CC để thử lại.'],
  id: ['Nonaktif', 'Episode ini belum memiliki takarir terjemahan', 'Takarir gagal dimuat. Ketuk CC untuk mencoba lagi.'],
  ms: ['Tutup', 'Tiada sari kata terjemahan untuk episod ini', 'Sari kata gagal dimuatkan. Ketik CC untuk mencuba lagi.'],
  fil: ['Naka-off', 'Walang isinaling subtitle para sa episode na ito', 'Hindi na-load ang subtitle. Pindutin ang CC upang subukang muli.']
};
const ccBtn = document.getElementById('ccBtn');
const subToast = document.getElementById('subToast');
subToast.setAttribute('role', 'status');
let subPreference = null; // null follows the interface language; 'off' is an explicit choice.
try { subPreference = localStorage.getItem('yt_sub_lang'); } catch (e) { /* storage unavailable */ }
let episodeSubs = null;
let indexFailed = false;
let subTrack = null;
let trackFailed = false;
let subToastTimer;

function availableSubtitles() {
  return episodeSubs?.[currentEp] || [];
}

function selectedSubtitle() {
  const available = availableSubtitles();
  if (subPreference === 'off') return null;
  if (available.includes(subPreference)) return subPreference;
  return available.includes(currentLang) ? currentLang : null;
}

function updateCcButton() {
  const [off, unavailable, retry] = SUB_STATUS[currentLang];
  const failed = indexFailed || trackFailed;
  const available = availableSubtitles().length > 0;
  ccBtn.disabled = !activeMedia || (!available && !indexFailed);
  ccBtn.classList.toggle('on', Boolean(subTrack) && !failed);
  ccBtn.textContent = failed ? 'CC ↻' : 'CC';
  ccBtn.title = failed ? retry : available ? 'CC · ' + (SUB_LABEL[selectedSubtitle()] || off) : unavailable;
  ccBtn.setAttribute('aria-label', ccBtn.title);
  if (failed) showSubtitleStatus(true);
}

function showSubtitleStatus(persistent = false) {
  clearTimeout(subToastTimer);
  subToast.textContent = ccBtn.title;
  subToast.hidden = false;
  if (!persistent) subToastTimer = setTimeout(() => { subToast.hidden = true; }, 1600);
}

async function loadSubtitleIndex() {
  const retry = indexFailed;
  indexFailed = false;
  subToast.hidden = true;
  updateCcButton();
  try {
    const response = await fetch('/data/subtitles.json?v=' + SUB_RELEASE, { cache: retry ? 'reload' : 'default' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const index = await response.json();
    if (!index || typeof index !== 'object' || Array.isArray(index)) throw new Error('Invalid subtitle index');
    const episodes = Object.hasOwn(index, show.id) ? index[show.id] : {};
    if (!episodes || typeof episodes !== 'object' || Array.isArray(episodes) ||
        Object.values(episodes).some(langs => !Array.isArray(langs) || langs.some(lang => !Object.hasOwn(SUB_LABEL, lang)))) {
      throw new Error('Invalid episode subtitle languages');
    }
    episodeSubs = episodes;
  } catch (error) {
    indexFailed = true;
    console.error('[Subtitles] Could not load the episode index', show.id, error);
  }
  applySubtitles();
}

function clearSubtitleTrack() {
  if (subTrack) {
    subTrack.track.mode = 'disabled';
    subTrack.remove();
    subTrack = null;
  }
  trackFailed = false;
  clearTimeout(subToastTimer);
  subToast.hidden = true;
}

function applySubtitles() {
  const lang = activeMedia && selectedSubtitle();
  const src = lang ? `subtitles/${show.id}/ep${currentEp}.${lang}.vtt?v=${SUB_RELEASE}` : null;
  if (src !== (subTrack?.getAttribute('src') || null)) {
    clearSubtitleTrack();
    if (src) {
      const track = document.createElement('track');
      track.kind = 'subtitles';
      track.srclang = lang;
      track.label = SUB_LABEL[lang];
      track.src = src;
      track.default = true;
      const fail = () => {
        if (subTrack !== track) return;
        trackFailed = true;
        console.error('[Subtitles] Could not read cues', track.src);
        updateCcButton();
      };
      track.addEventListener('error', fail);
      track.addEventListener('load', () => {
        if (subTrack !== track) return;
        const cues = track.track.cues;
        if (!cues?.length) { fail(); return; }
        for (const cue of Array.from(cues)) {
          // Keep unpositioned dialogue between the original captions and the controls.
          if (cue.line !== 'auto' || cue.region || cue.vertical) continue;
          cue.snapToLines = false;
          cue.line = 76;
        }
      });
      subTrack = track;
      video.appendChild(track);
      track.track.mode = 'showing';
    }
  }
  updateCcButton();
}

ccBtn.addEventListener('click', () => {
  if (indexFailed) { loadSubtitleIndex(); return; }
  if (trackFailed) { clearSubtitleTrack(); applySubtitles(); return; }
  const options = [null, ...availableSubtitles()];
  const next = options[(options.indexOf(selectedSubtitle()) + 1) % options.length];
  subPreference = next || 'off';
  try { localStorage.setItem('yt_sub_lang', subPreference); } catch (e) { /* storage unavailable */ }
  applySubtitles();
  showSubtitleStatus();
});

/* The controls reflect the actual media state. */
function labelControl(element, key) {
  element.setAttribute('aria-label', t(key));
  element.title = t(key);
}
function updateControlLabels() {
  labelControl(playBtn, video.paused ? 'player_play' : 'player_pause');
  labelControl(prevBtn, 'prev_ep');
  labelControl(nextBtn, 'next_ep');
  labelControl(fsBtn, isFullscreen() ? 'exit_fullscreen' : 'enter_fullscreen');
  labelControl(exitFsBtn, 'exit_fullscreen');
}
function setPlayingUI(playing) {
  [playIcon, discIcon].forEach(icon => icon.setAttribute('d', playing ? PAUSE_PATH : PLAY_PATH));
  player.classList.toggle('playing-pause', !playing);
  updateControlLabels();
}
function togglePlay() {
  if (!activeMedia) return;
  if (video.paused) {
    enterFullscreen(); // Call synchronously within the user gesture.
    playVideo();
  } else {
    video.pause();
  }
}
playBtn.addEventListener('click', togglePlay);
tapZone.addEventListener('click', togglePlay);
video.addEventListener('click', togglePlay);
video.addEventListener('play', () => {
  if (!activeMedia) return;
  setPlayingUI(true);
  hideTapToPlay();
  if (playerErrorKey !== 'fullscreen_failed') playerError.hidden = true;
});
video.addEventListener('pause', () => setPlayingUI(false));
video.addEventListener('error', () => {
  if (!activeMedia) return;
  stopWatchClock();
  showTapToPlay();
  reportPlayerError('play_failed', video.error);
});

/* mute */
muteBtn.addEventListener('click', () => {
  video.muted = !video.muted;
  muteWave.style.display = video.muted ? 'none' : '';
  muteIcon.style.opacity = video.muted ? '.55' : '1';
});

/* progress + time */
function fmt(s) {
  if (!isFinite(s)) return '0:00';
  s = Math.floor(s);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
let scrubbing = false;
video.addEventListener('timeupdate', () => {
  if (!scrubbing && video.duration) {
    progress.value = Math.round((video.currentTime / video.duration) * 1000);
    sampleWatchClock();
    savePlaybackPosition();
  }
  tCur.textContent = fmt(video.currentTime);
});
video.addEventListener('durationchange', () => { tDur.textContent = fmt(video.duration); });
progress.addEventListener('input', () => {
  scrubbing = true;
  if (video.duration) video.currentTime = (progress.value / 1000) * video.duration;
});
progress.addEventListener('change', () => { scrubbing = false; });

/* Fullscreen the container so custom controls and swipe gestures remain available.
   WebViews without the element Fullscreen API use an explicit viewport mode. */
let viewportFullscreen = false;
let fullscreenPending = false;
let focusBeforeFullscreen = null;
let inertOutside = [];
let scrollBeforeFullscreen = null;
function isFullscreen() {
  return document.fullscreenElement === player || viewportFullscreen;
}
function lockPageScroll() {
  if (scrollBeforeFullscreen) return;
  const { style } = document.body;
  scrollBeforeFullscreen = { x: window.scrollX, y: window.scrollY, top: style.top, left: style.left };
  style.top = `${-window.scrollY}px`;
  style.left = `${-window.scrollX}px`;
  document.documentElement.classList.toggle('player-fullscreen', true);
  document.body.classList.toggle('player-fullscreen', true);
}
function unlockPageScroll() {
  if (!scrollBeforeFullscreen) return;
  const { x, y, top, left } = scrollBeforeFullscreen;
  document.documentElement.classList.toggle('player-fullscreen', false);
  document.body.classList.toggle('player-fullscreen', false);
  document.body.style.top = top;
  document.body.style.left = left;
  scrollBeforeFullscreen = null;
  // Override the site's smooth scrolling so exiting never animates from the top.
  window.scrollTo({ left: x, top: y, behavior: 'instant' });
}
function syncFullscreen() {
  const active = isFullscreen();
  if (active && playerErrorKey === 'fullscreen_failed') playerError.hidden = true;
  if (active) lockPageScroll();
  player.classList.toggle('is-fullscreen', active);
  if (!active) unlockPageScroll();
  exitFsBtn.hidden = !active;
  if (active && !inertOutside.length) {
    let child = player;
    while (child.parentElement && child !== document.body) {
      for (const sibling of child.parentElement.children) {
        if (sibling !== child) { inertOutside.push([sibling, sibling.inert]); sibling.inert = true; }
      }
      child = child.parentElement;
    }
    exitFsBtn.focus({ preventScroll: true });
  } else if (!active) {
    inertOutside.forEach(([element, inert]) => { element.inert = inert; });
    inertOutside = [];
    const returnControl = focusBeforeFullscreen === tapToPlayBtn && tapToPlayBtn.hidden ? playBtn : focusBeforeFullscreen;
    returnControl?.focus({ preventScroll: true });
  }
  updateControlLabels();
}
async function enterFullscreen() {
  if (isFullscreen() || fullscreenPending) return;
  focusBeforeFullscreen = document.activeElement;
  if (!player.requestFullscreen || document.fullscreenEnabled === false) {
    console.info('[Player] Element fullscreen unavailable; using viewport mode');
    viewportFullscreen = true;
    syncFullscreen();
    return;
  }
  fullscreenPending = true;
  try { await player.requestFullscreen(); }
  catch (error) { reportPlayerError('fullscreen_failed', error); }
  finally { fullscreenPending = false; }
}
async function exitFullscreen() {
  if (viewportFullscreen) {
    viewportFullscreen = false;
    syncFullscreen();
  } else if (document.fullscreenElement === player) {
    try { await document.exitFullscreen(); }
    catch (error) { reportPlayerError('fullscreen_failed', error); }
  }
}
fsBtn.addEventListener('click', () => isFullscreen() ? exitFullscreen() : enterFullscreen());
exitFsBtn.addEventListener('click', exitFullscreen);
document.addEventListener('fullscreenchange', syncFullscreen);

/* Ignore editable controls and let native button keyboard actions work. */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && viewportFullscreen) { e.preventDefault(); exitFullscreen(); return; }
  if (e.target.matches('input, textarea, select, button, a, [contenteditable="true"]')) return;
  if (e.key === ' ') { e.preventDefault(); togglePlay(); }
  else if (e.key === 'ArrowRight' && video.duration) video.currentTime += 5;
  else if (e.key === 'ArrowLeft') video.currentTime = Math.max(0, video.currentTime - 5);
  else if (e.key === 'ArrowUp' && isFullscreen()) { e.preventDefault(); goPrev(); }
  else if (e.key === 'ArrowDown' && isFullscreen()) { e.preventDefault(); goNext(); }
  else if (e.key.toLowerCase() === 'n') goNext();
});

/* One gesture switches at most one episode; controls never count as swipes. */
let gesture = null;
let suppressClickUntil = 0;
function isGestureSurface(target) {
  return target === video || target === tapZone || target === player || !!target.closest('#tapToPlay');
}
player.addEventListener('pointerdown', e => {
  if (!e.isPrimary) { gesture = null; return; }
  if (!isFullscreen() || !isGestureSurface(e.target) || e.button !== 0) return;
  gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
  e.target.setPointerCapture(e.pointerId);
});
player.addEventListener('pointermove', e => {
  if (!gesture || gesture.id !== e.pointerId) return;
  if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 12) gesture.moved = true;
});
player.addEventListener('pointerup', e => {
  if (!gesture || gesture.id !== e.pointerId) return;
  const { x, y, moved } = gesture;
  gesture = null;
  const dx = e.clientX - x, dy = e.clientY - y;
  if (moved || Math.hypot(dx, dy) > 12) suppressClickUntil = Date.now() + 400;
  if (!isFullscreen() || Math.abs(dy) < 44 || Math.abs(dy) < Math.abs(dx) * 1.2) return;
  console.debug('[Player] Episode swipe', { show: show?.id, episode: currentEp, direction: dy < 0 ? 'next' : 'previous', dx, dy, pointerType: e.pointerType });
  if (dy < 0) goNext(); else goPrev();
});
player.addEventListener('pointercancel', () => { gesture = null; });
// iOS WebViews may still rubber-band the page despite overflow:hidden.
// Keep range input's native dragging; other fullscreen touches belong to the player.
player.addEventListener('touchmove', e => {
  if (!isFullscreen()) return;
  if (e.touches.length > 1) gesture = null;
  if (!e.target.closest('input[type="range"]') && e.cancelable) e.preventDefault();
}, { passive: false });
player.addEventListener('click', e => {
  if (Date.now() < suppressClickUntil && isGestureSurface(e.target)) { e.preventDefault(); e.stopPropagation(); }
}, true);
let wheelDelta = 0, lastWheel = 0, wheelLockedUntil = 0;
player.addEventListener('wheel', e => {
  if (!isFullscreen() || !isGestureSurface(e.target) || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  e.preventDefault();
  const now = Date.now();
  if (now < wheelLockedUntil) { lastWheel = now; return; }
  if (now - lastWheel > 180 || Math.sign(e.deltaY) !== Math.sign(wheelDelta)) wheelDelta = 0;
  lastWheel = now;
  wheelDelta += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? player.clientHeight : 1);
  if (Math.abs(wheelDelta) >= 80) {
    if (wheelDelta > 0) goNext(); else goPrev();
    wheelDelta = 0;
    wheelLockedUntil = now + 650;
  }
}, { passive: false });

const tapToPlayBtn = document.getElementById('tapToPlay');
function showTapToPlay() { tapToPlayBtn.hidden = false; }
function hideTapToPlay() { tapToPlayBtn.hidden = true; }
tapToPlayBtn.addEventListener('click', () => {
  video.muted = false;
  muteWave.style.display = '';
  muteIcon.style.opacity = '1';
  enterFullscreen();
  playVideo();
});

/* ---------- init ---------- */
async function boot() {
  const requestedId = params.get('id');
  show = requestedId === null ? SHOWS[0] : showById(requestedId);
  if (!show) {
    initLang(() => { document.title = t('show_unavailable') + ' — YT688'; });
    document.title = t('show_unavailable') + ' — YT688';
    document.querySelector('.watch-layout').hidden = true;
    document.getElementById('watchUnavailable').hidden = false;
    console.error('[Player] No matching show in the published catalog', { requestedId });
    return;
  }
  if (ViewerAccount.needsSessionForPlayback) await ViewerAccount.ready;
  const explicitEp = Number(params.get('ep'));
  currentEp = Number.isInteger(explicitEp) && explicitEp > 0
    ? Math.min(explicitEp, show.episodes)
    : getResumeEpisode(show) || 1;
  autoNext.setAttribute('aria-pressed', String(store.get('autonext', true)));
  /* Start on a user click so fullscreen and audible playback share activation. */
  video.muted = false;
  initLang(() => {
    applySubtitles();
    renderInfo();
    renderEpisodes();
    if (playerErrorKey) playerError.textContent = t(playerErrorKey);
    if (window.BizContact) BizContact.remount();
  });
  fillBanner('adSlotWatch', AD_CONFIG.banners.watch);
  renderInfo();
  loadSubtitleIndex();
  renderEpisodes();
  loadEp(params.get('autoplay') === '1');
  window.addEventListener('viewer:change', event => {
    updateFavBtns();
    if (event.detail.kind !== 'identity') return;
    // A continuing video must never add the previous viewer's position to the new account.
    // 廣告層還在播放時不重載:避免身份變更把剛開始的廣告攔腰打斷。
    if (document.querySelector('.ad-layer')) return;
    activeMedia = null;
    video.pause();
    if (!document.hidden) loadEp(false);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !activeMedia && !player.classList.contains('is-gated')) loadEp(false);
  });
}

/* Wait for an admin-published catalog (if any), then render */
window.CATALOG_READY.then(boot, showCatalogError);

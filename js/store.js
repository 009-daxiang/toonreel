/* Guest preferences stay on this device. Signed-in libraries live in the server session. */
const store = {
  get(k, fallback) {
    try {
      const v = localStorage.getItem('toonreel:' + k);
      return v === null ? fallback : JSON.parse(v);
    } catch (error) {
      console.error('[YT688] Unable to read saved ' + k, error);
      return fallback;
    }
  },
  set(k, v) {
    try { localStorage.setItem('toonreel:' + k, JSON.stringify(v)); }
    catch (error) { console.error('[YT688] Unable to save ' + k, error); }
  }
};

function accountError(code) {
  return Object.assign(new Error(code), { code });
}

async function accountRequest(path, body, csrf, keepalive = false) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (csrf) headers['X-Account-CSRF'] = csrf;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), path === 'session' ? 4500 : 12000);
  try {
    const response = await fetch('/_account/v1/' + path, {
      method: body === undefined ? 'GET' : 'POST', headers, credentials: 'same-origin',
      cache: 'no-store', body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal, keepalive
    });
    if (!response.headers.get('Content-Type')?.includes('application/json')) {
      throw accountError('service_unavailable');
    }
    const result = await response.json();
    if (!response.ok) throw accountError(typeof result.error === 'string' ? result.error : 'sync_failed');
    return result;
  } catch (error) {
    if (error.code && typeof error.code === 'string') throw error;
    console.warn('[YT688 accounts] Request failed', path, error.name);
    throw accountError('network_error');
  } finally {
    clearTimeout(timeout);
  }
}

const ViewerAccount = (() => {
  let user = null, token = null, epoch = 0, loadVersion = 0, loading = null;
  let favorites = [], progress = {};
  let sessionKnown = false;
  // Only this non-identifying hint and cross-tab signals are persisted.
  let expectAccount = store.get('viewer-signed-in', false);
  const updates = new Map();
  const pendingGuest = new Map();
  let sendTimer = 0;
  let lastErrorAt = -Infinity;

  function changed(kind) {
    window.dispatchEvent(new CustomEvent('viewer:change', { detail: { user, kind } }));
  }
  function report(error) {
    console.warn('[YT688 accounts]', error.code);
    if (performance.now() - lastErrorAt > 3500) {
      lastErrorAt = performance.now();
      window.dispatchEvent(new CustomEvent('viewer:error', { detail: { code: error.code } }));
    }
  }
  function signal(kind) {
    store.set('viewer-notice', { kind, nonce: Math.random() });
  }
  function forget() {
    ++epoch;
    ++loadVersion;
    sessionKnown = false;
    user = token = null;
    favorites = []; progress = {};
    clearTimeout(sendTimer); sendTimer = 0;
    updates.clear(); pendingGuest.clear();
    changed('identity');
  }
  function guestFavorites() {
    const ids = new Set(store.get('favs', []));
    for (const { path, body } of pendingGuest.values()) {
      if (path === 'favorite') { if (body.saved) ids.add(body.showId); else ids.delete(body.showId); }
    }
    return [...ids];
  }
  function guestProgress() {
    const current = store.get('progress', {});
    for (const { path, body } of pendingGuest.values()) {
      if (path !== 'progress') continue;
      const {showId, ...row} = body;
      if (row.remove) delete current[showId];
      else current[showId] = row;
    }
    return current;
  }
  function commitGuest() {
    if (!pendingGuest.size) return;
    const positions = guestProgress(), ids = guestFavorites();
    if ([...pendingGuest.values()].some(item => item.path === 'favorite')) store.set('favs', ids);
    if ([...pendingGuest.values()].some(item => item.path === 'progress')) store.set('progress', positions);
    pendingGuest.clear();
  }
  function saveGuest(path, body) {
    if (!guestAllowed()) { report(accountError('service_unavailable')); return false; }
    pendingGuest.set(path + ':' + body.showId, { path, body });
    if (sessionKnown) commitGuest();
    if (path === 'favorite' || body.remove) changed('library');
    return true;
  }
  function apply(state) {
    if (!state.user) commitGuest();
    else pendingGuest.clear();
    const same = token === state.csrf && user?.email === state.user?.email;
    if (!same) {
      ++epoch;
      clearTimeout(sendTimer); sendTimer = 0;
      updates.clear();
    }
    user = state.user; token = state.csrf;
    expectAccount = !!user; sessionKnown = true;
    store.set('viewer-signed-in', expectAccount);
    favorites = state.favorites; progress = state.progress;
    // A refresh can finish while newer changes are still in flight.
    for (const change of updates.values()) reflect(change.path, change.body);
    changed(same ? 'library' : 'identity');
  }
  function refresh() {
    const seq = ++loadVersion;
    const task = accountRequest('session').then(state => {
      if (seq === loadVersion) apply(state);
    }).catch(error => {
      if (seq !== loadVersion) return;
      if (user || expectAccount) report(error);
      else console.info('[YT688 accounts] Guest playback available; session check:', error.code);
    }).finally(() => { if (loading === task) loading = null; });
    loading = task;
    return task;
  }
  function guestAllowed() { return !user && (sessionKnown || !expectAccount); }
  function guestData() {
    const catalog = typeof SHOWS === 'undefined' ? [] : SHOWS;
    const limits = new Map(catalog.map(show => [show.id, show.episodes]));
    const favorites = store.get('favs', []).filter(id => limits.has(id));
    const progress = {};
    for (const [id, p] of Object.entries(store.get('progress', {}))) {
      if (!p || !Number.isInteger(p.ep) || p.ep < 1 || p.ep > (limits.get(id) || 0)) continue;
      if (!Number.isFinite(p.pct) || p.pct < 0 || p.pct > 1 || !Number.isFinite(p.ts) || p.ts <= 0) continue;
      progress[id] = {
        ep: p.ep, pct: p.pct, seconds: Number.isFinite(p.seconds) ? p.seconds : 0,
        completed: p.completed ?? (p.pct === 1), ts: Math.min(Math.floor(p.ts), Date.now())
      };
    }
    return { favorites, progress };
  }
  function reflect(path, body) {
    if (path === 'favorite') {
      favorites = favorites.filter(id => id !== body.showId);
      if (body.saved) favorites.push(body.showId);
    } else if (body.remove) {
      delete progress[body.showId];
    } else {
      const {showId, ...position} = body;
      progress[showId] = position;
    }
  }
  function schedule(delay) {
    if (sendTimer) return;
    sendTimer = setTimeout(() => { sendTimer = 0; flush(); }, delay);
  }
  async function deliver(change, keepalive) {
    const at = epoch;
    try {
      await accountRequest(change.path, change.body, token, keepalive);
      if (at !== epoch) return;
      ++loadVersion; // a session snapshot requested before this ACK may now be stale
      if (updates.get(change.key) === change) updates.delete(change.key);
      if (change.path === 'favorite' || change.body.remove) signal('library');
    } catch (error) {
      if (at !== epoch) return;
      report(error);
      if (error.code === 'session_expired' || error.code === 'csrf') {
        forget();
        await refresh();
      } else if (['network_error', 'sync_failed', 'service_unavailable', 'rate_limited', 'server_error'].includes(error.code)) {
        // Keep unacknowledged writes in this tab; never put private activity in device storage.
        schedule(15000);
      } else if (updates.get(change.key) === change) {
        updates.delete(change.key);
        await refresh();
      }
      throw error;
    }
  }
  function send(change, keepalive = false) {
    if (!change.promise) {
      change.promise = deliver(change, keepalive).finally(() => { change.promise = null; });
    }
    return change.promise;
  }
  function flush(keepalive = false) {
    // allSettled keeps the timer/unload path from producing unhandled rejections.
    // deliver reports each failure and retains retryable writes.
    return Promise.allSettled([...updates.values()].map(change => send(change, keepalive)));
  }
  function mutate(path, body, immediate) {
    const key = path + ':' + body.showId;
    const previous = updates.get(key);
    const change = { path, body, key, promise: null };
    updates.set(key, change); reflect(path, body);
    if (path === 'favorite' || body.remove) changed('library');
    if (!immediate) { schedule(10000); return; }
    // Server timestamps order progress. Favorite writes have no timestamp and must stay in order.
    if (path === 'favorite' && previous?.promise) {
      const at = epoch;
      change.promise = Promise.allSettled([previous.promise]).then(() => {
        if (at === epoch && updates.get(key) === change) return deliver(change, false);
      }).finally(() => { change.promise = null; });
    } else send(change, true);
    void Promise.allSettled([change.promise]); // the timer and click paths share the reported attempt
  }
  async function authenticate(path, body) {
    ++loadVersion; // discard older session reads
    const before = epoch;
    const state = await accountRequest(path, body);
    if (epoch !== before) { await refresh(); throw accountError('session_expired'); }
    ++loadVersion; apply(state); signal('identity');
    return state.user;
  }
  async function importGuest() {
    if (!user) throw accountError('session_expired');
    const before = epoch;
    const data = guestData();
    const state = await accountRequest('import', data, token);
    if (before !== epoch) throw accountError('session_expired');
    const importedFavorites = new Set(data.favorites);
    store.set('favs', store.get('favs', []).filter(id => !importedFavorites.has(id)));
    const remaining = store.get('progress', {});
    for (const [id, p] of Object.entries(data.progress)) {
      if (remaining[id]?.ts === p.ts) delete remaining[id];
    }
    store.set('progress', remaining);
    ++loadVersion; apply(state); signal('library');
  }
  async function logout() {
    if (!user) throw accountError('session_expired');
    window.dispatchEvent(new Event('viewer:leaving')); // checkpoint the active player before logout
    const before = epoch;
    await flush(true); // deliver reports failures; an unsaved update must never prevent logout
    if (before !== epoch) { if (!user) return; throw accountError('session_expired'); }
    const state = await accountRequest('logout', {}, token);
    ++loadVersion; apply(state); signal('identity');
  }

  window.addEventListener('storage', e => {
    if (e.key === 'toonreel:viewer-notice' && e.newValue) {
      if (JSON.parse(e.newValue).kind === 'identity') {
        expectAccount = store.get('viewer-signed-in', false);
        forget();
      }
      refresh();
    } else if (!user && ['toonreel:favs', 'toonreel:progress'].includes(e.key)) changed('library');
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !loading) refresh();
  });
  window.addEventListener('online', () => refresh().then(() => flush()));
  window.addEventListener('pageshow', e => { if (e.persisted) refresh(); });
  window.addEventListener('pagehide', event => {
    window.dispatchEvent(new Event('viewer:leaving'));
    flush(true);
    if (event.persisted) forget(); // never paint a previous account from the back/forward cache
  });
  return {
    ready: null, refresh, get needsSessionForPlayback() { return expectAccount && !sessionKnown; },
    get user() { return user; }, get epoch() { return epoch; },
    login: body => authenticate('login', body), register: body => authenticate('register', body),
    logout, importGuest, hasGuestData() {
      const data = guestData(); return !!(data.favorites.length || Object.keys(data.progress).length);
    },
    getFavorites: () => user ? [...favorites] : guestAllowed() ? guestFavorites() : [],
    getProgress: () => user ? progress : guestAllowed() ? guestProgress() : {},
    favoriteWrite: id => updates.get('favorite:' + id)?.promise,
    flushProgress(id) {
      const change = updates.get('progress:' + id);
      if (change) void Promise.allSettled([send(change, true)]);
    },
    reflectFavorite(id, saved) {
      if (user) { mutate('favorite', {showId:id, saved}, true); return true; }
      return saveGuest('favorite', { showId:id, saved });
    },
    reflectProgress(id, row, immediate) {
      if (user) { mutate('progress', { showId:id, ...row }, immediate); return; }
      saveGuest('progress', { showId:id, ...row });
    }
  };
})();
window.ViewerAccount = ViewerAccount;
ViewerAccount.ready = ViewerAccount.refresh();

function getFavs() { return ViewerAccount.getFavorites(); }
function isFav(id) { return getFavs().includes(id); }
function toggleFav(id) {
  const saved = !isFav(id);
  return ViewerAccount.reflectFavorite(id, saved) ? saved : null;
}
function getProgress() { return ViewerAccount.getProgress(); }

function getResumeEpisode(show, progress = getProgress()[show.id]) {
  if (!progress) return null;
  const episode = Number(progress.ep);
  if (!Number.isInteger(episode) || episode < 1 || episode > show.episodes) return null;
  const finished = progress.completed === true || (progress.completed == null && progress.pct >= 1);
  const next = finished ? episode + 1 : episode;
  return next <= show.episodes ? next : null;
}

let lastProgressTs = 0;
function nextProgressTimestamp() {
  lastProgressTs = Math.max(Date.now(), lastProgressTs + 1);
  return lastProgressTs;
}
function saveProgress(showId, ep, pct, seconds, completed = false, force = false) {
  ViewerAccount.reflectProgress(showId, { ep, pct, seconds, completed, ts: nextProgressTimestamp() }, force || completed);
}
function clearProgress(showId) {
  ViewerAccount.reflectProgress(showId, { remove:true, ts:nextProgressTimestamp() }, true);
}

/* ---------- shared UI helpers ---------- */

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._tm);
  showToast._tm = setTimeout(() => t.classList.remove('show'), 2200);
}

function showById(id) { return SHOWS.find(s => s.id === id); }

function starIcon() {
  return '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"/></svg>';
}
function heartIcon(filled) {
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20.5C4.5 15 3 10.5 5.5 7.4 7.6 4.8 11 5.3 12 8c1-2.7 4.4-3.2 6.5-.6 2.5 3.1 1 7.6-6.5 13.1z"/></svg>`;
}
function lockIcon() {
  return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
}

/* Build a standard vertical card for a show */
const BADGE_I18N = { TRENDING: 'badge_trending', HOT: 'badge_hot', NEW: 'badge_new', 'TOP 10': 'badge_top10' };
function badgeLabel(b) {
  const k = BADGE_I18N[(b || '').toUpperCase()];
  return k ? t(k) : b;
}

function escapeMarkup(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, char => entities[char]);
}

function cardHtml(show, { continue: cont, rank } = {}) {
  const title = escapeMarkup(displayShowTitle(show));
  const poster = escapeMarkup(posterFor(show, 'card'));
  if (cont) {
    const progress = getProgress()[show.id];
    const episode = getResumeEpisode(show, progress);
    if (episode === null) return '';
    const percent = episode === Number(progress.ep) ? Math.min(100, Math.max(0, Math.round(progress.pct * 100))) : 0;
    return `<a class="card continue show" href="${watchUrl(show, episode, { play: true })}">
      <div class="poster"><img src="${poster}" alt="" loading="lazy">
        <span class="ep-chip">${t('episode_number', { n: episode })}</span>
        <div class="resume-bar"><i style="width:${percent}%"></i></div>
      </div>
      <div class="meta"><div class="t">${title}</div></div>
    </a>`;
  }
  const saved = isFav(show.id);
  return `<article class="card show ${rank ? 'has-rank' : ''}" data-id="${escapeMarkup(show.id)}">
    <a href="${watchUrl(show, 1)}">
      <div class="poster">
        <img src="${poster}" alt="" loading="lazy" decoding="async">
        <span class="ep-chip">${show.episodes} ${t('eps_short')}</span>
        <div class="play-ov" aria-hidden="true"><span class="circle">▶</span></div>
        ${rank ? `<span class="rank-num ${rank <= 3 ? 'top' : ''}">${rank}</span>` : ''}
      </div>
      <div class="meta">
        <div class="t">${title}</div>
        <div class="g">${escapeMarkup(trGenres(show))}</div>
      </div>
    </a>
    <button class="fav ${saved ? 'on' : ''}" data-fav="${escapeMarkup(show.id)}" aria-pressed="${saved}" aria-label="${escapeMarkup(t('add_list'))} · ${title}">${heartIcon(saved)}</button>
  </article>`;
}

/* Event delegation for favorite buttons (works with dynamically added cards) */
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-fav]');
  if (!btn) return;
  const id = btn.dataset.fav;
  const now = toggleFav(id);
  if (now === null) return;
  document.querySelectorAll('[data-fav]').forEach(control => {
    if (control.dataset.fav !== id) return;
    control.classList.toggle('on', now);
    control.setAttribute('aria-pressed', String(now));
    control.innerHTML = heartIcon(now);
  });
  const epoch = ViewerAccount.epoch;
  const [result] = await Promise.allSettled([ViewerAccount.favoriteWrite(id)]);
  if (result.status === 'rejected' || epoch !== ViewerAccount.epoch) return;
  showToast(now ? t('added_list') : t('removed_list'));
  /* refresh My List view if we are on it */
  if (typeof currentView === 'function' && currentView() === 'mylist') renderMyList?.();
});

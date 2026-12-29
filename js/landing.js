(() => {
  'use strict';
  const show = JSON.parse(document.getElementById('landing-show').textContent);
  const entry = new URL('../', location.href);
  const episodeLinks = [...document.querySelectorAll('[data-episode]')];
  const playable = new Set(episodeLinks.map(link => Number(link.dataset.episode)));

  function render() {
    const title = displayShowTitle(show);
    const tagline = displayShowTagline(show);
    const description = displayShowDesc(show);
    document.title = title + ' | YT688';
    document.getElementById('series-title').textContent = title;
    document.getElementById('series-genres').textContent = trGenres(show);
    document.getElementById('series-count').textContent = playable.size + ' ' + t('eps_total');
    document.getElementById('series-tagline').textContent = tagline;
    const synopsis = document.getElementById('series-description');
    synopsis.textContent = description;
    synopsis.hidden = !description || description === tagline;
    document.querySelector('meta[name="description"]').content = description || tagline;
    const saved = getResumeEpisode(show);
    const resume = playable.has(saved);
    const selected = resume ? saved : Number(episodeLinks[0].dataset.episode);
    const primary = document.getElementById('start-series');
    primary.href = new URL(watchUrl(show, selected, {play:true}), entry);
    document.getElementById('start-label').textContent = resume
      ? t('resume_now') + ' · ' + t('episode_number', {n:selected})
      : t('watch_episode', {n:selected});
    for (const link of episodeLinks) {
      const episode = Number(link.dataset.episode);
      link.href = new URL(watchUrl(show, episode, {play:true}), entry);
      link.setAttribute('aria-label', t('episode_number', {n:episode}));
    }
    for (const link of document.querySelectorAll('[data-entry]')) {
      const url = new URL(link.dataset.entry, entry);
      url.searchParams.set('lang', currentLang);
      link.href = url;
    }
  }

  window.addEventListener('viewer:change', render);
  document.addEventListener('yt688:langchange', render);
  initLang();
  document.querySelectorAll('[data-interactive]').forEach(control => { control.hidden = false; });
})();

/* ============================================================
   ToonReel — shared PWA glue
   • registers the service worker
   • captures the browser install prompt (beforeinstallprompt)
   • shows a dismissible smart banner on phone browsers
   ============================================================ */

(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js?v=20261126cc2', { updateViaCache: 'none' }).catch(error => {
        console.error('[PWA] Service worker registration failed:', error);
      });
    });
  }

  window.PWA = {
    installEvent: null,
    markEngaged() { sessionStorage.setItem('yt688:engaged', '1'); },
    async promptInstall() {
      const ev = this.installEvent;
      if (!ev) { location.href = 'download.html?lang=' + encodeURIComponent(currentLang); return; }
      this.installEvent = null;
      ev.prompt();
      const { outcome } = await ev.userChoice;
      if (outcome === 'accepted') hideBanner();
    }
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.PWA.installEvent = e;
    document.dispatchEvent(new CustomEvent('pwa:installable'));
  });
  window.addEventListener('appinstalled', hideBanner);

  function isStandalone() {
    return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  }

  /* ---------- smart banner ---------- */
  function showBanner() {
    if (isStandalone() || document.body.classList.contains('watch-page') ||
        location.pathname.endsWith('download.html') || document.querySelector('.app-banner')) return;
    if (sessionStorage.getItem('yt688:engaged') !== '1' ||
        localStorage.getItem('toonreel:banner') === 'dismissed') return;

    const el = document.createElement('div');
    el.className = 'app-banner';
    el.innerHTML = `
      <img src="assets/icons/icon-192.png" alt="" />
      <div class="ab-text">
        <b>${t('getapp')}</b>
        <span>${t('banner_sub')}</span>
      </div>
      <button class="ab-install">${t('install_pwa')}</button>
      <button class="ab-close" aria-label="Close">✕</button>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));

    el.querySelector('.ab-close').addEventListener('click', () => {
      localStorage.setItem('toonreel:banner', 'dismissed');
      hideBanner();
    });
    el.querySelector('.ab-install').addEventListener('click', () => {
      localStorage.setItem('toonreel:banner', 'dismissed');
      window.PWA.promptInstall();
    });
  }
  function hideBanner() {
    document.querySelector('.app-banner')?.remove();
  }

  window.addEventListener('pageshow', showBanner);
  document.addEventListener('yt688:langchange', () => {
    hideBanner();
    showBanner();
  });
})();

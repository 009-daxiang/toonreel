/* Playback analytics and the account sheet shared by the library, drama pages and player. */
(() => {
  window.YTAnalytics = { track: (event, data) => window.YTVisitorAnalytics?.track(event, data) };

  const account = window.ViewerAccount;
  const entry = document.querySelector('a[data-viewer-entry]');
  const dialog = document.createElement('dialog');
  dialog.id = 'accountModal';
  dialog.className = 'viewer-dialog';
  dialog.setAttribute('aria-labelledby', 'accTitle');
  document.body.append(dialog);
  let mode = 'login';
  let busy = false;
  let shownEmail = null;

  const errorKeys = {
    invalid_email: 'viewer_invalid_email', invalid_username: 'viewer_invalid_name',
    password_length: 'viewer_password_length', password_mismatch: 'viewer_mismatch',
    email_taken: 'auth_exists', invalid_credentials: 'auth_bad', rate_limited: 'viewer_rate',
    session_expired: 'viewer_expired', csrf: 'viewer_expired',
    network_error: 'viewer_network', service_unavailable: 'viewer_network',
    sync_failed: 'viewer_sync_failed', storage_full: 'viewer_storage'
  };

  function notifyError(code, defaultKey = 'viewer_request_failed') {
    const message = t(errorKeys[code] || defaultKey);
    if (!dialog.open) { showToast(message); return; }
    const error = dialog.querySelector('#accError');
    error.textContent = message;
    error.hidden = false;
  }

  function paintButtons() {
    const user = account.user;
    if (entry) {
      const labelKey = user ? 'viewer_center' : 'auth_login';
      const label = entry.querySelector('[data-viewer-entry-label]');
      label.dataset.i18n = labelKey;
      label.textContent = t(labelKey);
      if (user) entry.removeAttribute('aria-haspopup');
      else entry.setAttribute('aria-haspopup', 'dialog');
    }
    const label = t(user ? 'viewer_account' : 'auth_login');
    for (const el of document.querySelectorAll('[data-viewer-account]')) {
      el.setAttribute('aria-label', label);
      el.title = label;
      const text = el.querySelector('[data-viewer-label]');
      if (text) text.textContent = user ? user.username : label;
      const initial = el.querySelector('.viewer-initial');
      if (initial) {
        el.querySelector('svg').toggleAttribute('hidden', !!user);
        initial.hidden = !user;
        initial.textContent = user ? Array.from(user.username)[0].toLocaleUpperCase() : '';
      }
    }
  }

  function field(id, key, type, autocomplete, limits = '') {
    return '<label for="' + id + '">' + t(key) + '<input id="' + id + '" name="' + id +
      '" type="' + type + '" autocomplete="' + autocomplete + '" required ' + limits + '></label>';
  }

  function render() {
    const user = account.user;
    shownEmail = user?.email ?? null;
    const registering = mode === 'register';
    const title = t(user ? 'viewer_account' : registering ? 'auth_register' : 'auth_login');
    const error = '<p class="viewer-error" id="accError" role="alert" hidden></p>';
    const heading = '<div class="viewer-dialog-head"><h2 id="accTitle">' + title +
      '</h2><button type="button" class="viewer-close" data-close aria-label="' +
      t('viewer_close') + '">×</button></div>';
    if (user) {
      dialog.innerHTML = heading + '<div class="viewer-profile"><div><strong id="accName"></strong><small id="accIdentity"></small></div>' +
        '<a id="accLibrary" class="btn btn-primary">' + t('viewer_library') + '</a>' +
        (account.hasGuestData() ? '<button type="button" class="btn btn-ghost" data-import>' + t('viewer_import') + '</button>' : '') +
        '<button type="button" class="viewer-switch" data-logout>' + t('auth_logout') + '</button></div>' + error;
      dialog.querySelector('#accName').textContent = user.username;
      dialog.querySelector('#accIdentity').textContent = user.email;
      const library = dialog.querySelector('#accLibrary');
      library.href = entry ? entry.href : document.getElementById('view-mylist') ? '#/mylist' :
        'index.html?lang=' + encodeURIComponent(currentLang) + '#/mylist';
      library.addEventListener('click', () => dialog.close());
    } else {
      dialog.innerHTML = heading + '<p class="viewer-note">' + t('viewer_sync_note') + '</p><form>' +
        field('accEmail', 'auth_email', 'email', 'username', 'maxlength="254" autocapitalize="none" spellcheck="false"') +
        (registering ? field('accUsername', 'viewer_name', 'text', 'nickname') : '') +
        field('accPass', 'viewer_password', 'password', registering ? 'new-password' : 'current-password') +
        (registering ? field('accConfirm', 'viewer_confirm', 'password', 'new-password') : '') + error +
        '<button type="submit" id="accGo" class="btn btn-primary">' + title + '</button></form>' +
        '<button type="button" class="viewer-switch" data-switch>' + t(registering ? 'auth_login' : 'auth_register') + '</button>';
    }
  }

  function setBusy(value) {
    busy = value;
    dialog.setAttribute('aria-busy', String(value));
    dialog.querySelectorAll('button:not([data-close]), input').forEach(el => { el.disabled = value; });
  }

  function focusFormOrClose() {
    (dialog.querySelector('#accEmail') || dialog.querySelector('[data-close]'))?.focus();
  }

  document.addEventListener('click', async event => {
    const trigger = event.target.closest('[data-viewer-account], a[data-viewer-entry]');
    if (!trigger || event.defaultPrevented) return;
    if (trigger === entry) {
      if (account.user || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      await account.ready;
      if (account.needsSessionForPlayback) await account.refresh();
      if (account.user) { location.assign(entry.href); return; }
    }
    if (dialog.open || busy) return;
    mode = 'login';
    render();
    dialog.showModal();
    focusFormOrClose();
  });

  dialog.addEventListener('close', () => {
    dialog.replaceChildren(); // Drop both password fields and account details immediately.
  });

  dialog.addEventListener('click', async event => {
    if (event.target.closest('[data-close]')) { dialog.close(); return; }
    if (busy) return;
    if (event.target.closest('[data-switch]')) {
      const email = dialog.querySelector('#accEmail').value;
      mode = mode === 'login' ? 'register' : 'login';
      render();
      dialog.querySelector('#accEmail').value = email;
      focusFormOrClose();
      return;
    }
    const logout = event.target.closest('[data-logout]');
    const importing = event.target.closest('[data-import]');
    if (!logout && !importing) return;
    setBusy(true);
    try {
      if (logout) {
        await account.logout();
        if (dialog.open) dialog.close();
      } else {
        await account.importGuest();
        if (dialog.open) { render(); focusFormOrClose(); }
        showToast(t('viewer_imported'));
      }
    } catch (error) { notifyError(error.code); }
    finally { setBusy(false); }
  });

  dialog.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy) return;
    const email = dialog.querySelector('#accEmail').value.trim();
    const password = dialog.querySelector('#accPass').value;
    const registering = mode === 'register';
    const username = registering ? dialog.querySelector('#accUsername').value.trim() : '';
    const confirmPassword = registering ? dialog.querySelector('#accConfirm').value : '';
    if (registering && password !== confirmPassword) {
      notifyError('password_mismatch');
      dialog.querySelector('#accConfirm').focus();
      return;
    }
    setBusy(true);
    dialog.querySelector('#accError').hidden = true;
    try {
      if (registering) await account.register({email, username, password, confirmPassword});
      else await account.login({email, password});
      if (dialog.open) {
        if (account.hasGuestData()) { render(); focusFormOrClose(); }
        else dialog.close();
      }
      showToast(t('auth_welcome') + ', ' + account.user.username);
    } catch (error) { notifyError(error.code); }
    finally { setBusy(false); }
  });

  window.addEventListener('viewer:change', () => {
    paintButtons();
    if (dialog.open && !busy && shownEmail !== (account.user?.email ?? null)) {
      render();
      focusFormOrClose();
    }
  });
  window.addEventListener('viewer:error', event => notifyError(event.detail.code, 'viewer_sync_failed'));
  document.addEventListener('yt688:langchange', paintButtons);
  paintButtons();
})();

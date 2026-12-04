/* Internal training demo: the real login form's own submission pipeline (clientlibs_login.min.js -- an encryption-key
 * fetch, then a pubsub event an SDK is meant to pick up) needs backend services this mirror does not have, and its
 * native fallback posts to an absolute https://deal.ig.com/... URL that would leave the mirror entirely. This takes
 * over submission of the same markup (#account_id / #nonEncryptedPassword) and checks it against a real account
 * instead -- see mockapi._login / auth.authenticate. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }

  function showError(msg) {
    var box = $('mirror-login-error');
    if (!box) {
      box = document.createElement('div');
      box.id = 'mirror-login-error';
      box.setAttribute('style', 'background:#fbe9e7;color:#b3261e;border:1px solid #f3c6c1;border-radius:6px;padding:10px 14px;margin:0 0 16px;font-size:14px;max-width:360px');
      var form = $('loginForm');
      if (form && form.parentNode) form.parentNode.insertBefore(box, form);
    }
    box.textContent = msg;
  }

  if (/(?:^|[?&])error=1(?:&|$)/.test(location.search)) {        // the plain form-encoded backstop failed and redirected back here
    showError('Incorrect email or password.');
  }

  var busy = false;
  function submitLogin() {
    if (busy) return;
    busy = true;
    var email = (($('account_id') || {}).value || '').trim();
    var password = ($('nonEncryptedPassword') || {}).value || '';
    fetch('/dealing/pd/login.htm', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.ok) { window.location.href = new URLSearchParams(location.search).get('next') || d.redirect || '/en/myig/dashboard/'; return; }
      busy = false;
      showError(d.message || 'Incorrect email or password.');
    }).catch(function () { busy = false; showError('Could not reach the server. Try again.'); });
  }

  // The real page's own script binds a click handler to #loginbutton that calls preventDefault(), so the form never
  // fires a submit event at all and hands the password to a login SDK whose services this mirror does not have.
  // Taking the click in the capture phase, before that handler, is what keeps the button working here; the submit
  // listener below still covers pressing Enter in one of the fields.
  document.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.id === 'loginbutton') {
        e.preventDefault();
        e.stopImmediatePropagation();
        submitLogin();
        return;
      }
      el = el.parentNode;
    }
  }, true);

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.id !== 'loginForm') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    submitLogin();
  }, true);
})();

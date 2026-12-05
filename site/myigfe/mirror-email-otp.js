/* Internal training demo: requires a one-time code -- sent to the account's CURRENT email, plus an authenticator code
 * if 2FA is active -- before a changed email address takes effect, because the new email becomes the account's login.
 * The real app's own equivalent (a VerifyMePopup micro-frontend, loaded only for a short list of IG company ids) is not
 * something this mirror has captured, so this intercepts the save call the Personal details screen makes and drives an
 * equivalent flow against this mirror's own endpoints instead; see mockapi._email_otp_request / _email_otp_confirm. */
(function () {
  'use strict';
  // The real app calls usermanagement/contactDetails/email?hasTastyAccount=<bool>, and usermanagement/v2/
  // contactDetails/email when it would have used its MFA popup.  An expression anchored at 'email' matched neither,
  // because of the query string, so this never ran and the save went straight through without a code.
  var TARGET = /\/usermanagement\/(?:v2\/)?contactDetails\/email(?:[?#]|$)/;
  var realFetch = window.fetch;
  if (!realFetch) return;

  function jsonResponse(status, body) {
    return new Response(JSON.stringify(body), { status: status, headers: { 'Content-Type': 'application/json' } });
  }

  function runOtpFlow(newEmail) {
    return realFetch('/_mirror/email-otp/request', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newEmail: newEmail })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, status: r.status, d: d }; });
    }).then(function (res) {
      if (!res.ok) return jsonResponse(res.status, res.d);
      var code = window.prompt('We sent a verification code to your current email address. Enter it to confirm your new email address:');
      if (code === null) return jsonResponse(400, { message: 'Email change cancelled.' });
      var totp = '';
      if (res.d.needsAuthenticator) {
        totp = window.prompt('Enter the current 6-digit code from your authenticator app:') || '';
      }
      return realFetch('/_mirror/email-otp/confirm', {
        method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code, totp: totp })
      });
    }).catch(function () {
      return jsonResponse(500, { message: 'Could not reach the server. Try again.' });
    });
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = String((init && init.method) || (typeof input === 'object' && input && input.method) || 'GET').toUpperCase();
    if (method !== 'PUT' || !TARGET.test(url)) {
      return realFetch.apply(window, arguments);
    }
    var newEmail = '';
    try {
      var body = JSON.parse((init && init.body) || '{}');
      var emails = body.emails || [];
      newEmail = (emails[0] || {}).email || '';
    } catch (e) { /* fall through with an empty email; the server rejects it */ }
    return runOtpFlow(newEmail);
  };
})();

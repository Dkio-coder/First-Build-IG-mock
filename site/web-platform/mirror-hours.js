/* Internal training demo: tells the server which time zone this visitor is in, so a closed market can say when it opens in the visitor's own time.
 * (The trading hours themselves are decided on the server, from its own clock.) */
(function () {
  try {
    var tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) document.cookie = 'mirror_tz=' + encodeURIComponent(tz) + '; Path=/; SameSite=Lax; Max-Age=31536000';
  } catch (e) {}
})();

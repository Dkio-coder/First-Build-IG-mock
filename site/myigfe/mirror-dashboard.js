/* Internal training demo: the MyIG dashboard's partner banner.
 * In the original page an Optimizely experiment writes this banner into the dashboard's <div class="optimizely">.  Optimizely is switched off in this copy,
 * so the same markup is written here, with the image served from this site.  The banner does not link anywhere. */
(function () {
  if (!/^\/en\/myig\/dashboard/.test(location.pathname)) return;
  var HTML = '<div id="optimizely-extension-mirror" class="optimizely-banner dashboard-panel gap-b-4"><a class="optimizely-banner__link" href="#" onclick="return false">' +
             '<img src="/assets/dashboard/partner-banner.png" class="optimizely-banner__image" alt="Partner with the World’s No.1 CFD Provider"/></a></div>';
  var st = document.createElement('style');
  st.textContent = '.optimizely-banner{background-color:transparent}.optimizely-banner__image{max-width:100%;height:auto}.optimizely-banner__link{cursor:default}';
  document.head.appendChild(st);
  var n = 0, iv = setInterval(function () {
    var box = document.querySelector('.optimizely');
    if (box && !box.querySelector('.optimizely-banner')) box.innerHTML = HTML;
    if (++n > 120) clearInterval(iv);              // the dashboard builds its content a little after load: keep looking for 2 minutes
  }, 1000);
})();

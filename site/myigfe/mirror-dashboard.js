/* Internal training demo: the MyIG dashboard's partner banner.
 * In the original page an Optimizely experiment writes this banner into the dashboard's <div class="optimizely">.  Optimizely is switched off in this copy,
 * so the same markup is written here, with the image served from this site.  The banner does not link anywhere. */
(function () {
  // The account tiles are laid out as a five-column table at desktop width, so on a phone the page itself ends up
  // about twice the viewport and slides sideways -- the header and everything else going with it, with Margin,
  // Available and Profit/Loss off the right-hand edge.  The real site serves a different layout to phones; this copy
  // has only the desktop one, so instead let the tile scroll within itself and leave the page where it is.
  var narrow = document.createElement('style');
  narrow.textContent =
    '@media (max-width:767px){' +
    'html,body{max-width:100%;overflow-x:hidden}' +
    '#my-ig .box-account-table{overflow-x:auto;-webkit-overflow-scrolling:touch}' +
    '#my-ig .box-account-table .account-table-container{min-width:620px}' +
    '}';
  document.documentElement.appendChild(narrow);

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

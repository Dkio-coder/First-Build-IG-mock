/* Internal training demo: a headline in an asset's News tab opens the original article in a new tab.
 * (The platform's own article view would show a wire-service copyright line that does not belong to these headlines.) */
(function () {
  var links = {};
  function refresh() {
    var heads = [].slice.call(document.querySelectorAll('.ig-news_item .ig-news_headline'));
    var titles = heads.map(function (h) { return (h.getAttribute('title') || h.textContent).trim(); }).filter(function (t) { return t && !links[t]; });
    if (!titles.length) return;
    fetch('/_mirror/news-links', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titles: titles }) })
      .then(function (r) { return r.json(); }).then(function (m) { for (var k in m) links[k] = m[k]; }).catch(function () {});
  }
  document.addEventListener('click', function (e) {
    var item = e.target.closest && e.target.closest('.ig-news_item');
    if (!item) return;
    var h = item.querySelector('.ig-news_headline'); var t = h ? (h.getAttribute('title') || h.textContent).trim() : '';
    if (links[t]) { e.stopPropagation(); e.preventDefault(); window.open(links[t], '_blank', 'noopener,noreferrer'); }
  }, true);
  setInterval(refresh, 2000);
})();

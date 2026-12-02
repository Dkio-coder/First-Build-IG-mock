/* Internal training demo: a one-line note under the Client Sentiment tab saying where its figures come from
 * (IG's own client-positioning data is not available in this copy). */
(function () {
  function name() {
    var v = document.querySelector('.ig-market-view'); if (!v) return '';
    var t = (v.innerText || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return t[0] || '';
  }
  var last = '';
  function tick() {
    var box = document.querySelector('.sentiment_content');
    if (!box || box.getBoundingClientRect().width === 0) return;
    var n = name(), note = box.parentElement.querySelector('.mirror-sentiment-note');
    if (note && note.getAttribute('data-name') === n) return;
    fetch('/_mirror/sentiment-note?name=' + encodeURIComponent(n)).then(function (r) { return r.json(); }).then(function (d) {
      var el = box.parentElement.querySelector('.mirror-sentiment-note');
      if (!el) { el = document.createElement('div'); el.className = 'mirror-sentiment-note'; el.style.cssText = 'margin:10px 16px;font:11px/15px system-ui,sans-serif;color:#8a8f98'; box.parentElement.appendChild(el); }
      el.setAttribute('data-name', n); el.textContent = d.note || '';
    }).catch(function () {});
  }
  setInterval(tick, 2000);
})();

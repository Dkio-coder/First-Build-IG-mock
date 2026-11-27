/* Internal training demo: fills the Change and % Change columns of the platform's market lists.
 * The platform's own streaming carries no change figures here, so the figures come from this server (/_mirror/changes):
 *  - markets with a live price feed: their own change and % change;
 *  - markets without one (indices, silver, oil ...): the % change of a tracking ETF, marked with an asterisk and a tooltip (a stand-in, not the market's own figure).
 * Refreshes every 3 seconds for the rows on screen. */
(function () {
  function vis(e) { var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  function decimals(s) { var m = /\.(\d+)/.exec(s || ''); return m ? m[1].length : 0; }
  function num(v) { var n = parseFloat(v); return isNaN(n) ? null : n; }
  function signed(n, d) { return (n > 0 ? '+' : '') + n.toFixed(d); }
  function setCell(c, text, n, title) {
    if (!c) return;
    if (c.textContent.trim() !== text) c.textContent = text;
    c.classList.remove('text-price-neutral', 'text-price-up', 'text-price-down');
    c.classList.add(n > 0 ? 'text-price-up' : (n < 0 ? 'text-price-down' : 'text-price-neutral'));
    if (title) c.setAttribute('title', title); else c.removeAttribute('title');
  }
  var busy = false;
  function tick() {
    if (busy) return;
    var rows = [].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis);
    if (!rows.length) return;
    var named = rows.map(function (r) { var e = r.querySelector('.cell-market-name_name'); return { row: r, name: e ? (e.getAttribute('title') || e.textContent).trim() : '' }; }).filter(function (x) { return x.name; });
    if (!named.length) return;
    var names = []; named.forEach(function (x) { if (names.indexOf(x.name) < 0) names.push(x.name); });
    busy = true;
    fetch('/_mirror/changes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ names: names }) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        named.forEach(function (x) {
          var d = res[x.name]; if (!d) return;
          var sell = x.row.querySelector('[data-automation=sell]'), dp = decimals(sell ? sell.textContent : '');
          var ch = num(d.change), pc = num(d.pct);
          if (d.proxy) {                                                   // a stand-in: percent only, marked
            if (pc !== null) setCell(x.row.querySelector('[data-automation=percentChange]'), signed(pc, 2) + '*', pc,
              'Stand-in: the % change of the ETF ' + d.proxy + ', which tracks this market. This market has no live price feed here.');
            return;
          }
          if (ch !== null) setCell(x.row.querySelector('[data-automation=change]'), signed(ch, dp || 2), ch, '');
          if (pc !== null) setCell(x.row.querySelector('[data-automation=percentChange]'), signed(pc, 2), pc, '');
        });
      }).catch(function () {}).then(function () { busy = false; });
  }
  setInterval(tick, 3000);
})();

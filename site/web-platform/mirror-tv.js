/* Internal training demo: shows the TradingView Advanced Chart widget in the platform's Chart tab.
 * The widget is TradingView-hosted (sealed iframe, TradingView's data and branding; the credit link must stay).
 * Assets whose name has no known TradingView symbol keep the platform's own (empty) chart. */
(function () {
  var FX = /^([A-Z]{3})\/([A-Z]{3})\b/;
  var TABLE = [  // [regex on the asset name, TradingView symbol]
    [/US Tech 100/i, 'FOREXCOM:NSXUSD'], [/US 500|S&P 500/i, 'FOREXCOM:SPXUSD'], [/Wall Street|Dow Jones/i, 'FOREXCOM:DJI'],
    [/FTSE 100|UK 100/i, 'FOREXCOM:UKXGBP'], [/Germany 40|DAX/i, 'FOREXCOM:GRXEUR'], [/France 40|CAC/i, 'FOREXCOM:FRXEUR'],
    [/Japan 225|Nikkei/i, 'TVC:NI225'], [/Hong Kong HS50|Hang Seng/i, 'TVC:HSI'], [/Volatility|VIX/i, 'TVC:VIX'],
    [/Spot Gold|Gold\b/i, 'OANDA:XAUUSD'], [/Spot Silver|Silver\b/i, 'OANDA:XAGUSD'], [/US Crude|Oil - US|WTI/i, 'TVC:USOIL'],
    [/Brent/i, 'TVC:UKOIL'], [/Natural Gas/i, 'NYMEX:NG1!'], [/Copper/i, 'COMEX:HG1!'],
    [/Bitcoin\b/i, 'COINBASE:BTCUSD'], [/Ether\b|Ethereum/i, 'COINBASE:ETHUSD'], [/Solana/i, 'COINBASE:SOLUSD'], [/Ripple|XRP/i, 'BITSTAMP:XRPUSD'],
    [/Litecoin/i, 'COINBASE:LTCUSD'], [/Dogecoin/i, 'COINBASE:DOGEUSD'], [/Cardano/i, 'COINBASE:ADAUSD'], [/Bitcoin Cash/i, 'COINBASE:BCHUSD'],
    [/\bApple\b/i, 'NASDAQ:AAPL'], [/Tesla/i, 'NASDAQ:TSLA'], [/Microsoft/i, 'NASDAQ:MSFT'], [/Amazon/i, 'NASDAQ:AMZN'], [/NVIDIA/i, 'NASDAQ:NVDA'],
    [/Alphabet|Google/i, 'NASDAQ:GOOGL'], [/Meta Platforms|Facebook/i, 'NASDAQ:META'], [/Netflix/i, 'NASDAQ:NFLX'], [/Coca-Cola/i, 'NYSE:KO'], [/Disney/i, 'NYSE:DIS']
  ];
  function symbolFor(name) {
    var m = FX.exec(name); if (m) return 'FX:' + m[1] + m[2];
    for (var i = 0; i < TABLE.length; i++) if (TABLE[i][0].test(name)) return TABLE[i][1];
    return null;
  }
  function assetName(view) {
    var t = (view.innerText || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    return t[0] || '';
  }
  function widget(container, scriptName, config) {   // TradingView embed: config JSON is the script's text content
    var w = document.createElement('div'); w.className = 'tradingview-widget-container__widget'; w.style.cssText = 'height:calc(100% - 18px);width:100%';
    var c = document.createElement('div'); c.className = 'tradingview-widget-copyright'; c.style.cssText = 'font:10px/18px system-ui,sans-serif;height:18px;text-align:center;overflow:hidden';
    c.innerHTML = '<a href="https://www.tradingview.com/" rel="noopener nofollow" target="_blank">Track all markets on TradingView</a>';
    var s = document.createElement('script'); s.type = 'text/javascript'; s.async = true;
    s.src = 'https://s3.tradingview.com/external-embedding/' + scriptName; s.innerHTML = JSON.stringify(config);
    container.className = 'tradingview-widget-container'; container.appendChild(w); container.appendChild(c); container.appendChild(s);
  }
  function isDark() { return document.body.classList.contains('dark-theme'); }      // the platform's Theme setting (Settings > Platform settings)
  var DARK_BG = '#131722', LIGHT_BG = '#ffffff';
  function build(host, symbol, dark) {
    host.innerHTML = '';
    var msg = document.createElement('div'); msg.textContent = 'Loading TradingView\u2026 (needs access to tradingview.com)';
    msg.style.cssText = 'position:absolute;top:45%;left:0;right:0;text-align:center;font:13px system-ui,sans-serif;color:' + (dark ? '#9aa4b2' : '#667') + ';z-index:0';
    // the chart fills the whole panel (there is no price strip above it); the widget may resize its holder, never the box
    var chart = document.createElement('div'); chart.style.cssText = 'position:absolute;left:0;right:0;bottom:0;top:0;z-index:1;background:' + (dark ? DARK_BG : LIGHT_BG) + ';overflow:hidden';
    var chartHolder = document.createElement('div'); chartHolder.style.cssText = 'height:100%;overflow:hidden'; chart.appendChild(chartHolder);
    host.appendChild(msg); host.appendChild(chart);
    widget(chartHolder, 'embed-widget-advanced-chart.js', { autosize: true, symbol: symbol, interval: 'D', timezone: 'Etc/UTC', theme: dark ? 'dark' : 'light', style: '1', locale: 'en', backgroundColor: dark ? DARK_BG : LIGHT_BG,
      allow_symbol_change: false, hide_side_toolbar: true, withdateranges: true, support_host: 'https://www.tradingview.com' });
  }
  var HIDE_TABS = /^\s*market\s+data\s*$/i;     // asset-panel tabs that are hidden in the demo
  var HIDE_PICKER = /^\s*options\s*$/i;
  function hideTabs() {
    var tabs = document.querySelectorAll('.ig-market-view_drawer-tab');
    for (var i = 0; i < tabs.length; i++) if (HIDE_TABS.test(tabs[i].textContent) && tabs[i].style.display !== 'none') tabs[i].style.display = 'none';
    // the 'Options' tab in an asset's header (contract picker): opens the options chain, hidden in the demo
    var picks = document.querySelectorAll('.contract-picker .tabs-nav_tab');
    for (var j = 0; j < picks.length; j++) if (HIDE_PICKER.test(picks[j].textContent) && picks[j].style.display !== 'none') picks[j].style.display = 'none';
  }
  function tick() {
    hideTabs();
    var body = document.querySelector('.ig-market-view_drawer-body');
    var chart = body && body.querySelector('.ig-chart-html5');
    var ov = document.getElementById('mirror-tv-overlay');
    var active = chart && chart.getBoundingClientRect().width > 0;
    if (!active) { if (ov) ov.remove(); return; }
    var view = body.closest('.ig-market-view'); var name = view ? assetName(view) : '';
    var sym = symbolFor(name);
    if (!sym) { if (ov) ov.remove(); return; }
    var dark = isDark();
    if (ov && ov.getAttribute('data-sym') === sym && ov.getAttribute('data-dark') === String(dark) && ov.parentElement === body) return;       // rebuilt when the market or the theme changes
    if (ov) ov.remove();
    if (getComputedStyle(body).position === 'static') body.style.position = 'relative';
    ov = document.createElement('div'); ov.id = 'mirror-tv-overlay'; ov.setAttribute('data-sym', sym); ov.setAttribute('data-dark', String(dark));
    ov.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;z-index:50;background:' + (dark ? DARK_BG : LIGHT_BG);
    body.appendChild(ov); build(ov, sym, dark);
  }
  setInterval(tick, 600);
})();

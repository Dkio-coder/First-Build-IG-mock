/* TEMPORARY probe (never shipped): Client Sentiment tab after a Demo deal (EUR/USD) and for Bitcoin. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message)});
  function openRow(rx,cat){var tries=0,iv=setInterval(function(){tries++; if(tries>12){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis).filter(function(r){return rx.test(txt(r))})[0];
    if(row){clearInterval(iv);(row.querySelector('.ig-grid_cell')||row).click()} else {click(cat)}},2500)}
  function sentTab(){var t=document.querySelector('.ig-market-view_drawer-tab--sentiment'); if(t) t.click(); return !!t}
  function dump(tag){var b=document.querySelector('.sentiment_content'); var v=b?b.parentElement:null; beacon(tag+': '+(v?(v.innerText||'').replace(/\s+/g,' ').slice(0,520):'(no sentiment panel)'))}
  setTimeout(function(){fetch('/nwtpdeal/v3/orders/positions/otc',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({dealReference:'SENT1',epic:'CS.D.EURUSD.MINI.IP',direction:'BUY',size:1,orderType:'MARKET'})}).then(function(r){beacon('demo BUY placed: '+r.status)})},7000);
  setTimeout(function(){openRow(/EUR\/USD/,'FX')},9000);
  setTimeout(function(){beacon('EUR/USD tab: '+sentTab())},28000);
  setTimeout(function(){dump('EUR/USD SENTIMENT')},36000);
  setTimeout(function(){openRow(/Bitcoin/,'Cryptocurrency')},38000);
  setTimeout(function(){beacon('Bitcoin tab: '+sentTab())},58000);
  setTimeout(function(){dump('BITCOIN SENTIMENT')},66000);
})();

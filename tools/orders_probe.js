/* TEMPORARY probe (never shipped): create a working order through the API, then look at the Orders panel. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  setTimeout(function(){fetch('/nwtpdeal/v3/orders/workingorders/otc',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({dealReference:'PO1',epic:'CS.D.EURUSD.MINI.IP',direction:'BUY',size:1,level:1.05,orderType:'LIMIT'})}).then(function(r){beacon('placed order: '+r.status)})},10000);
  setTimeout(function(){beacon('Orders menu: '+click('Orders'))},20000);
  [28000,36000].forEach(function(ms){setTimeout(function(){var v=document.body.innerText.replace(/\s+/g,' ');var k=v.indexOf('Orders Add to workspace');beacon('ORDERS VIEW @'+ms/1000+'s: '+(k>=0?v.slice(k,k+260):v.slice(0,200))+' || counters: '+(v.match(/Positions\s+\d+\s+Orders\s+\d+/)||['?'])[0])},ms)});
})();

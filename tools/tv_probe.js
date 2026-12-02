/* TEMPORARY probe (never shipped): opens US Tech 100 and checks the TradingView overlay. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop())});
  setTimeout(function(){click('Indices')},4500);
  setTimeout(function(){var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100/.test(txt(e))&&e.children.length<=3&&txt(e).length<60})[0];if(hit){(hit.closest('[class*=row],li,tr,a,button')||hit).click()}},7500);
  function report(tag){var ov=document.getElementById('mirror-tv-overlay');
    if(!ov){beacon(tag+' overlay: none');return}
    var fr=[].slice.call(ov.querySelectorAll('iframe')).map(function(x){var b=x.getBoundingClientRect();return Math.round(b.width)+'x'+Math.round(b.height)+'@'+Math.round(b.top-ov.getBoundingClientRect().top)+' '+(x.src||'').replace(/^https:\/\/www\.tradingview-widget\.com\/embed-widget\//,'').slice(0,24)});var f=ov.querySelector('iframe');var r=ov.getBoundingClientRect();beacon(tag+' IFRAMES ('+fr.length+'): '+fr.join(' ; ')+' | credits: '+ov.querySelectorAll('.tradingview-widget-copyright a').length);
    beacon(tag+' overlay sym='+ov.getAttribute('data-sym')+' size='+Math.round(r.width)+'x'+Math.round(r.height)+' iframe='+(f?(f.src||'').slice(0,90)+' '+Math.round(f.getBoundingClientRect().width)+'x'+Math.round(f.getBoundingClientRect().height):'none yet')+' credit='+(!!ov.querySelector('.tradingview-widget-copyright a')))}
  [24000,32000,45000].forEach(function(ms){setTimeout(function(){report('['+ms/1000+'s]')},ms)});
  setTimeout(function(){click('Deal');},38000);
  setTimeout(function(){report('[after Deal tab]')},42000);
  setTimeout(function(){var t=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='Chart'})[0];if(t)t.click()},46000);
  setTimeout(function(){report('[back on Chart]')},52000);
})();

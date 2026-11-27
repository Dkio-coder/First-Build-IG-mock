/* TEMPORARY probe (never shipped): Change / % Change columns in the FX list and the Indices list. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message)});
  function dump(tag){var rs=[].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis).slice(0,7).map(function(r){
      function c(a){var e=r.querySelector('[data-automation='+a+']');return e?(txt(e)||'_')+(e.className.match(/text-price-(up|down)/)?'('+e.className.match(/text-price-(up|down)/)[1]+')':''):'?'}
      var ch=r.querySelector('[data-automation=percentChange]');
      return (r.querySelector('.cell-market-name_name')||{textContent:'?'}).textContent.trim()+' | sell '+c('sell')+' | chg '+c('change')+' | % '+c('percentChange')+(ch&&ch.getAttribute('title')?' [tip: '+ch.getAttribute('title').slice(0,40)+'...]':'')});
    beacon(tag+': '+rs.join(' || '))}
  var t1=0, iv1=setInterval(function(){t1++; if([].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis).length>3||t1>16){clearInterval(iv1);return} click('FX')},2500);
  setTimeout(function(){dump('FX @20s')},20000);
  setTimeout(function(){dump('FX @26s')},26000);
  setTimeout(function(){click('Indices')},28000);
  setTimeout(function(){dump('INDICES @38s')},38000);
  setTimeout(function(){dump('INDICES @46s')},46000);
  setTimeout(function(){click('Commodities')},47000);
  setTimeout(function(){dump('COMMODITIES @58s')},58000);
})();

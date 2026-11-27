/* TEMPORARY probe (never shipped): the MyIG dashboard banner and Live prices panel. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  [14000,24000].forEach(function(ms){setTimeout(function(){
    var im=document.querySelector('.optimizely-banner__image');
    beacon('@'+ms/1000+'s BANNER: '+(im?('img '+im.naturalWidth+'x'+im.naturalHeight+' shown '+Math.round(im.getBoundingClientRect().width)+'px complete='+im.complete):'(not in page)'));
    var t=document.body.innerText.replace(/\s+/g,' '); var k=t.indexOf('Live prices'); beacon('@'+ms/1000+'s LIVE PRICES: '+(k>=0?t.slice(k,k+330):'(no panel)'))},ms)});
})();

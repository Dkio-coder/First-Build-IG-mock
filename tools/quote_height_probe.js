/* TEMPORARY probe (never shipped): how tall does the Single Quote widget get once it has loaded? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  var tries=0, iv=setInterval(function(){tries++; if(document.querySelector('.ig-market-view')||tries>14){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis).filter(function(r){return /EUR\/USD/.test(txt(r))})[0];
    if(row){(row.querySelector('.ig-grid_cell')||row).click()} else {click('FX')}},2500);
  setTimeout(function(){click('Chart')},18000);
  var t0=Date.now();
  var poll=setInterval(function(){
    var ov=document.getElementById('mirror-tv-overlay'); if(!ov) return;
    var f=ov.querySelector('iframe[src*="single-quote"]'); if(!f) return;
    var b=f.getBoundingClientRect(), box=f.closest('.tradingview-widget-container');
    beacon('t+'+Math.round((Date.now()-t0)/1000)+'s quote iframe '+Math.round(b.width)+'x'+Math.round(b.height)+' | strip box h='+(ov.children[1]?Math.round(ov.children[1].getBoundingClientRect().height):'?')+' | iframe.style.height='+f.style.height+' | container.style.height='+(box?box.style.height:'-'));
  },5000);
  setTimeout(function(){clearInterval(poll)},70000);
})();

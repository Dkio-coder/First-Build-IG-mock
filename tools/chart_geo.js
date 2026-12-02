/* TEMPORARY probe (never shipped): the chart overlay after the price strip was removed. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  function R(e){var b=e.getBoundingClientRect();return Math.round(b.left)+','+Math.round(b.top)+' '+Math.round(b.width)+'x'+Math.round(b.height)}
  window.addEventListener('error',function(e){beacon('ERR '+e.message)});
  var tries=0, iv=setInterval(function(){tries++; if(document.querySelector('.ig-market-view')||tries>14){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis).filter(function(r){return /EUR\/USD/.test(txt(r))})[0];
    if(row){(row.querySelector('.ig-grid_cell')||row).click()} else {click('FX')}},2500);
  setTimeout(function(){click('Chart')},18000);
  setTimeout(function(){
    var ov=document.getElementById('mirror-tv-overlay'); if(!ov){beacon('no overlay');return}
    var o=ov.getBoundingClientRect(); beacon('overlay '+R(ov));
    [].slice.call(ov.querySelectorAll('iframe')).forEach(function(f,i){var b=f.getBoundingClientRect();beacon(' iframe'+i+' '+(f.src||'').split('/').slice(-2).join('/').slice(0,40)+' top='+Math.round(b.top-o.top)+' bottom='+Math.round(b.bottom-o.top)+' h='+Math.round(b.height)+' (overlay h='+Math.round(o.height)+')')});
    beacon('credit lines: '+ov.querySelectorAll('.tradingview-widget-copyright').length+' | text: '+[].slice.call(ov.querySelectorAll('.tradingview-widget-copyright')).map(txt).join(' / '));
  },30000);
})();

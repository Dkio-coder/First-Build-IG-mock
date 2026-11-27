/* TEMPORARY probe (never shipped): reads price cells of share rows in the Shares list. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1200))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  function rowsMatching(rx){return [].slice.call(document.querySelectorAll('.ig-grid_row')).filter(function(r){return vis(r)&&rx.test(txt(r))})}
  function cells(r){return [].slice.call(r.querySelectorAll('.ig-grid_cell')).map(txt).join(' / ').slice(0,110)}
  setTimeout(function(){beacon('CLICK Shares: '+click('Shares'))},5000);
  [14000,22000].forEach(function(ms){setTimeout(function(){
    ['Apple','Tesla','Micron','Advanced Micro','Alphabet','Tencent'].forEach(function(n){var r=rowsMatching(new RegExp(n))[0];beacon('['+ms/1000+'s] '+n+': '+(r?cells(r):'(row not on screen)'))})},ms)});
})();

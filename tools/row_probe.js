/* TEMPORARY probe (never shipped): markup of FX list rows. */
(function(){
  window.addEventListener('error',function(e){try{new Image().src='/__drv?m='+encodeURIComponent('ERR '+e.message)}catch(x){}});
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  var tries=0, iv=setInterval(function(){tries++;
    var rows=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis);
    if(rows.length>2||tries>20){clearInterval(iv);
      setTimeout(function(){var rs=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis); beacon('rows visible: '+rs.length); var row=rs[0]; if(!row) return;
        beacon('ROW HTML: '+row.outerHTML.replace(/\s+/g,' ').replace(/<svg[\s\S]*?<\/svg>/g,'<svg/>').slice(0,1700));
        var hdr=document.querySelector('[class*=grid_header],[class*=grid_head]'); beacon('HEADER HTML: '+(hdr?hdr.outerHTML.replace(/\s+/g,' ').slice(0,800):'(none)'))},3000); return}
    click('FX')},2500);
})();

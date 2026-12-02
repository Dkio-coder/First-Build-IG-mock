/* TEMPORARY probe (never shipped): choose Dark in Settings, then open a chart. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button,label')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message)});
  setTimeout(function(){beacon('Settings: '+click('Settings'))},9000);
  setTimeout(function(){var l=[].slice.call(document.querySelectorAll('label')).filter(vis).filter(function(e){return /^\s*dark\s*$/i.test(txt(e))})[0];if(l)l.click();beacon('Dark chosen: '+!!l)},13000);
  var tries=0, iv=null;
  setTimeout(function(){iv=setInterval(function(){tries++; if(document.querySelector('.ig-market-view')||tries>14){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis).filter(function(r){return /EUR\/USD/.test(txt(r))})[0];
    if(row){(row.querySelector('.ig-grid_cell')||row).click()} else {click('FX')}},2500)},16000);
  setTimeout(function(){click('Chart')},40000);
  setTimeout(function(){var ov=document.getElementById('mirror-tv-overlay');beacon('theme class: '+(document.body.classList.contains('dark-theme')?'dark':'light')+' | overlay: '+(ov?('data-dark='+ov.getAttribute('data-dark')+' bg='+ov.style.background):'none')+' | iframe config dark: '+(ov&&/dark/.test(decodeURIComponent((ov.querySelector('iframe')||{src:''}).src))))},52000);
})();

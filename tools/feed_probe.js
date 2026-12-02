/* TEMPORARY probe (never shipped): clicks the right-hand panel tabs and reads what each shows. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1500))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon('REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,3).join(' | '))});
  function tab(label){var el=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)===label&&e.getBoundingClientRect().left>1100})[0];if(el){el.click();return true}return false}
  function panel(){var f=[].slice.call(document.querySelectorAll('[class*=feed]')).filter(function(e){return vis(e)&&e.getBoundingClientRect().left>1100&&e.getBoundingClientRect().width>200}).sort(function(a,b){return b.innerText.length-a.innerText.length})[0];
    return f?f.innerText.replace(/\s+/g,' ').slice(0,560):'(no feed panel)'}
  function items(){return document.querySelectorAll('.feed-item').length}
  [['Notifications',7000,12000],['Posts',13000,18000],['All',19000,24000]].forEach(function(x){
    setTimeout(function(){beacon('CLICK '+x[0]+': '+tab(x[0]))},x[1]);
    setTimeout(function(){beacon('['+x[0]+'] feed items on screen: '+items()+' | '+panel())},x[2])});
})();

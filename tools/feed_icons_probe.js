/* TEMPORARY probe (never shipped): do the news items show their source icon and market icon (images actually loaded)? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1500))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function tab(label){var el=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)===label&&e.getBoundingClientRect().left>1100})[0];if(el){el.click();return true}return false}
  setTimeout(function(){tab('Notifications')},5000);
  setTimeout(function(){
    var items=[].slice.call(document.querySelectorAll('.feed-item--twitter'));
    beacon('items on screen: '+items.length);
    items.slice(0,6).forEach(function(it,i){
      var imgs=[].slice.call(it.querySelectorAll('img'));
      beacon('  #'+i+' '+(it.querySelector('.feed-item_header-title')||{textContent:'?'}).textContent+' | '+imgs.map(function(m){return m.src.replace(location.origin,'')+' '+(m.complete&&m.naturalWidth>0?'loaded '+m.naturalWidth+'px':'NOT LOADED')+' shown '+Math.round(m.getBoundingClientRect().width)+'px'}).join(' ; '))});
    var all=[].slice.call(document.querySelectorAll('.feed-item--twitter img'));
    beacon('SUMMARY images: '+all.length+', loaded: '+all.filter(function(m){return m.complete&&m.naturalWidth>0}).length+', hidden by error: '+all.filter(function(m){return m.style.display==='none'}).length);
  },12000);
})();

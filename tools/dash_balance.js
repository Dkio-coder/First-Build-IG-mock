/* TEMPORARY probe (never shipped): do the MyIG dashboard balance cells fill in? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon('REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,3).join(' | ').slice(0,300))});
  setTimeout(function(){
    beacon('TEXT '+document.body.innerText.replace(/\s+/g,' ').slice(0,900));
    beacon('seen: '+JSON.stringify(window.__lsSeen||{}).slice(0,600));
    beacon('ITEMS: '+JSON.stringify((window.__lsItems||[]).slice(0,10)));
  },16000);
})();

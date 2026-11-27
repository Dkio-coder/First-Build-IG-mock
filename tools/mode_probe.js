/* TEMPORARY probe (never shipped): what does the platform show for the chosen account? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  setTimeout(function(){
    var t=document.body.innerText.replace(/\s+/g,' ');
    beacon('cookie mode: '+(document.cookie.match(/mirror_mode=(\w+)/)||[])[1]);
    beacon('TEXT '+t.slice(0,420));
    beacon('money-like: '+(t.match(/[£$]\s?[\d,]+(\.\d+)?/g)||[]).slice(0,12).join(' | '));
    beacon('tag: '+(document.getElementById('mirror-account-tag')||{textContent:'(none)'}).textContent);
    beacon('seen streams: '+JSON.stringify(window.__lsSeen||{}).slice(0,700));
  },13000);
})();

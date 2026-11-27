/* TEMPORARY probe (never shipped): what does the stand-in's events poller see? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  [12000,20000].forEach(function(ms){setTimeout(function(){beacon('EV@'+ms/1000+'s '+JSON.stringify(window.__lsEv||'none'))},ms)});
})();

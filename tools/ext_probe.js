/* TEMPORARY probe (never shipped): lists every outside host the platform page contacts after opening an asset. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  setTimeout(function(){click('Indices')},4500);
  setTimeout(function(){var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100/.test(txt(e))&&e.children.length<=3&&txt(e).length<60})[0];if(hit){(hit.closest('[class*=row],li,tr,a,button')||hit).click()}},7500);
  function report(tag){
    var seen={};performance.getEntriesByType('resource').forEach(function(e){try{var u=new URL(e.name);if(u.host!==location.host){var k=u.host;seen[k]=(seen[k]||0)+1}}catch(x){}});
    var paths={};performance.getEntriesByType('resource').forEach(function(e){try{var u=new URL(e.name);if(u.host!==location.host&&/ig\.com|optimizely|unpkg|googletagmanager/.test(u.host)){var k=u.host+u.pathname.replace(/\/[A-Za-z0-9_-]{16,}/g,'/*').slice(0,70);paths[k]=(paths[k]||0)+1}}catch(x){}});
    beacon(tag+' PATHS: '+Object.keys(paths).sort().map(function(k){return k+' x'+paths[k]}).join(' | '));
    beacon(tag+' OUTSIDE HOSTS: '+(Object.keys(seen).sort().map(function(k){return k+' x'+seen[k]}).join(' | ')||'none'));
  }
  setTimeout(function(){report('[25s]')},25000);
  setTimeout(function(){report('[38s]')},38000);
})();

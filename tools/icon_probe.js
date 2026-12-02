/* TEMPORARY probe (never shipped): icons drawn with a CSS mask (their colour is the element's background-colour). */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  setTimeout(function(){
    var seen={}, out=[];
    [].slice.call(document.querySelectorAll('body *')).forEach(function(e){
      var r=e.getBoundingClientRect(); if(r.width<6||r.height<6||r.width>60||r.height>60) return;
      var cs=getComputedStyle(e), mk=cs.webkitMaskImage||cs.maskImage||''; if(!/url|svg/.test(mk)) return;
      var key=e.tagName+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).trim().replace(/\s+/g,'.').slice(0,60); if(seen[key]) return; seen[key]=1;
      out.push(key+' bg='+cs.backgroundColor+' <'+(mk.match(/\/([a-z0-9-]+?)-[0-9a-f]{8,}\.svg/)||['','?'])[1]+'>')});
    beacon('MASKED ICONS ('+out.length+'): '+out.slice(0,16).join(' || '));
    beacon('MASKED MORE: '+out.slice(16,40).join(' || '));
    // the nav item icons: look at elements right of the Positions label
    var lab=[].slice.call(document.querySelectorAll('a,li,span,div')).filter(function(e){return e.children.length===0&&(e.textContent||'').trim()==='Positions'})[0];
    if(lab){var row=lab.closest('li,a,div[class*=nav],div'); beacon('POSITIONS ROW HTML: '+row.outerHTML.replace(/\s+/g,' ').slice(0,700))}
  },12000);
})();

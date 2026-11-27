/* TEMPORARY probe (never shipped): where does the word 'Options' appear once an asset is open? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function rect(e){var r=e.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height)}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  function chain(e,n){var c=[],p=e;for(var i=0;i<n&&p;i++){c.push(p.tagName+'.'+String(p.className&&p.className.baseVal!==undefined?p.className.baseVal:p.className).trim().split(/\s+/).slice(0,2).join('.'));p=p.parentElement}return c.join(' < ')}
  function scan(tag){
    var hits=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/options/i.test(txt(e))&&txt(e).length<40&&e.children.length===0});
    beacon(tag+' leaf elements mentioning options: '+hits.length);
    hits.slice(0,10).forEach(function(e,i){beacon(tag+'  #'+i+' "'+txt(e)+'" ['+rect(e)+'] '+chain(e,5))});
  }
  setTimeout(function(){click('Indices')},4500);
  setTimeout(function(){var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100/.test(txt(e))&&e.children.length<=3&&txt(e).length<60})[0];if(hit){(hit.closest('[class*=row],li,tr,a,button')||hit).click()}},7500);
  setTimeout(function(){scan('[asset open, Chart tab]')},18000);
  setTimeout(function(){var d=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='Deal'})[0];if(d)d.click()},20000);
  setTimeout(function(){scan('[asset open, Deal tab]')},25000);
})();

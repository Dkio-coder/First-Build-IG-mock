/* TEMPORARY DOM probe (never shipped): opens an asset and logs the structure around the chart area. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function rect(e){var r=e.getBoundingClientRect();return Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height)}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  setTimeout(function(){click('Indices')},9000);
  setTimeout(function(){var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100/.test(txt(e))&&e.children.length<=3&&txt(e).length<60})[0];if(hit){(hit.closest('[class*=row],li,tr,a,button')||hit).click()}},15000);
  setTimeout(function(){
    var m=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&/Right-click chart for options/.test(txt(e))})[0];
    if(!m){beacon('PROBE chart hint not found');return}
    var chain=[],p=m;for(var i=0;i<14&&p;i++){chain.push((p.tagName+'.'+String(p.className).trim().split(/\s+/).slice(0,3).join('.')+' ['+rect(p)+']'));p=p.parentElement}
    beacon('PROBE chain(up from hint): '+chain.join('  <  '));
    var tabs=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='Chart'})[0];
    if(tabs){var c2=[],q=tabs;for(var j=0;j<10&&q;j++){c2.push(q.tagName+'.'+String(q.className).trim().split(/\s+/).slice(0,3).join('.')+' ['+rect(q)+']');q=q.parentElement}beacon('PROBE chain(up from Chart tab): '+c2.join('  <  '))}
    var cv=[].slice.call(document.querySelectorAll('canvas,svg')).filter(function(e){var r=e.getBoundingClientRect();return r.width>300&&r.height>150});
    beacon('PROBE big canvas/svg: '+cv.map(function(e){return e.tagName+'.'+String(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,40)+' ['+rect(e)+'] parent='+(e.parentElement?e.parentElement.className:'')}).join(' ; '));
    beacon('PROBE title: '+[].slice.call(document.querySelectorAll('[class*=market-view] *')).filter(function(e){return vis(e)&&e.children.length===0&&/US Tech 100/.test(txt(e))}).map(function(e){return e.tagName+'.'+e.className+' "'+txt(e)+'"'}).slice(0,3).join(' ; '));
  },26000);
})();

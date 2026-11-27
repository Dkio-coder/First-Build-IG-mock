/* TEMPORARY test driver for the trading platform (never shipped): opens Indices, clicks an asset, logs errors and requests. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  function log(s){if(/reddit|optimizely|imizely|taboola|google|doubleclick|tiktok|bing|clarity|telemetry|faro/i.test(s))return;beacon(s)}
  var t0=Date.now();function T(){return '['+Math.round((Date.now()-t0)/1000)+'s] '}
  ['error','warn'].forEach(function(k){var o=console[k];console[k]=function(){try{log(T()+'console.'+k+': '+[].slice.call(arguments).map(function(x){return x&&x.stack?x.stack.split('\n').slice(0,3).join(' | '):(typeof x==='object'?JSON.stringify(x):String(x))}).join(' '))}catch(e){}return o.apply(console,arguments)}});
  window.addEventListener('error',function(e){log(T()+'ERR '+(e.message||'')+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){log(T()+'REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,16).map(function(x){return x.trim().replace(/http:\/\/localhost:8080\/web-platform\/assets\//,'')}).join(' | '))});
  var X=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=u;return X.apply(this,arguments)};
  XMLHttpRequest.prototype.send=function(){var x=this;x.addEventListener('loadend',function(){log(T()+'xhr '+x.__m+' '+String(x.__u).replace(/\?.*/,'').slice(-60)+' -> '+x.status)});return S.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u){var a=arguments,s=String(u&&u.url||u);return F.apply(this,a).then(function(r){log(T()+'fetch '+s.replace(/\?.*/,'').slice(-60)+' -> '+r.status);return r},function(e){log(T()+'fetch FAIL '+s.slice(-60)+' '+e);throw e})};
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function state(){var sp=[].slice.call(document.querySelectorAll('[class*=spinner],[class*=loader],[class*=loading]')).filter(vis).length;
    log(T()+'STATE spinnerVisible='+sp+' panels='+document.querySelectorAll('[class*=workspace-panel]').length+' bodyChars='+txt(document.body).length+' tabs='+[].slice.call(document.querySelectorAll('[class*=drawer] [role=tab],[class*=market-view] [role=tab],[class*=ig-market-view] li')).filter(vis).map(txt).join('/').slice(0,80))}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){log(T()+'CLICK '+label);els[0].click();return true}log(T()+'NOT FOUND '+label);return false}
  setTimeout(function(){state();click('Indices')},9000);
  setTimeout(function(){state();
    var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100|Wall Street|Japan 225|FTSE 100|Germany 40/.test(txt(e))&&e.children.length<=3&&txt(e).length<60});
    log(T()+'MATCHES '+hit.length+' first="'+(hit[0]?txt(hit[0]):'')+'" class="'+(hit[0]?hit[0].className:'')+'" parent="'+(hit[0]&&hit[0].parentElement?hit[0].parentElement.className:'')+'"');
    var flyout=[].slice.call(document.querySelectorAll('[class*=flyout],[class*=browse],[class*=search]')).filter(vis).map(function(e){return e.className.toString().slice(0,40)}).slice(0,6);log(T()+'PANELS '+flyout.join(' ; '));
    log(T()+'TEXT '+txt(document.body).replace(/\s+/g,' ').slice(0,700));
    if(hit[0]){var row=hit[0].closest('[class*=row],li,tr,a,button')||hit[0];log(T()+'CLICK asset: '+txt(row).slice(0,50));row.click()}},15000);
  function panelText(){var d=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&txt(e)==='Deal'&&e.children.length===0})[0];
    var p=d;for(var k=0;k<14&&p&&p.parentElement;k++){p=p.parentElement;if(p.innerText&&p.innerText.length>260&&p.getBoundingClientRect().width>300)break}
    return p?p.innerText.replace(/\s+/g,' ').slice(0,1100):'(panel not found)'}
  function tab(label){var el=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&txt(e)===label&&e.children.length===0})[0];if(el){log(T()+'TAB click '+label);el.click();return true}log(T()+'TAB not found '+label);return false}
  setTimeout(function(){log(T()+'PANEL(initial) '+panelText())},24000);
  [['Deal',26000,31000],['Order',32000,37000],['Alert',38000,43000],['Info',44000,49000],['Chart',50000,55000]].forEach(function(x){setTimeout(function(){tab(x[0])},x[1]);setTimeout(function(){log(T()+'PANEL('+x[0]+') '+panelText())},x[2])});
  [18000].forEach(function(ms){setTimeout(state,ms)});
})();

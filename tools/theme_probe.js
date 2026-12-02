/* TEMPORARY probe (never shipped): choose Dark in Settings and watch the request and the page. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button,label')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  var X=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=String(u);return X.apply(this,arguments)};
  XMLHttpRequest.prototype.send=function(b){var x=this,u=x.__u; if(/preferences/.test(u)){var bd=b?String(b).slice(0,300):'';x.addEventListener('loadend',function(){var rt=x.responseType;beacon('XHR '+x.__m+' '+u.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*/,'')+' -> '+x.status+(bd?' | body: '+bd:'')+' | reply: '+((rt===''||rt==='text')?(x.responseText||'').slice(0,160):'(blob)'))})} return S.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);var p=F.apply(this,arguments);if(/preferences/.test(s))p.then(function(r){beacon('FETCH '+((o&&o.method)||'GET')+' '+s.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*/,'')+' -> '+r.status+(o&&o.body?' | body: '+String(o.body).slice(0,200):''))});return p};
  function theme(){return 'html.class='+document.documentElement.className.slice(0,80)+' | body.class='+document.body.className.slice(0,100)+' | bodyBg='+getComputedStyle(document.body).backgroundColor+' | data-theme='+(document.documentElement.getAttribute('data-theme')||document.body.getAttribute('data-theme')||'-')}
  setTimeout(function(){beacon('initial: '+theme())},9000);
  setTimeout(function(){beacon('Settings: '+click('Settings'))},11000);
  setTimeout(function(){var t=document.body.innerText.replace(/\s+/g,' ');var k=t.indexOf('Theme');beacon('SETTINGS TEXT: '+(k>=0?t.slice(Math.max(0,k-60),k+260):t.slice(0,300)))},16000);
  setTimeout(function(){var els=[].slice.call(document.querySelectorAll('label,span,div,button,input')).filter(vis).filter(function(e){return /^\s*dark\s*$/i.test(txt(e))||(e.value==='DARK')});beacon('dark controls: '+els.slice(0,4).map(function(e){return e.tagName+'.'+String(e.className).slice(0,30)}).join(' ; '));if(els[0])els[0].click()},18000);
  setTimeout(function(){beacon('after Dark: '+theme())},24000);
})();

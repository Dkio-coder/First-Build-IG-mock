/* TEMPORARY probe (never shipped): click each watchlist and log requests, errors and any error message on screen. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1500))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  var cur='';
  window.addEventListener('error',function(e){beacon('['+cur+'] ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon('['+cur+'] REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,4).join(' | '))});
  var X=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=u;return X.apply(this,arguments)};
  XMLHttpRequest.prototype.send=function(){var x=this;x.addEventListener('loadend',function(){var u=String(x.__u);if(/watchlist|markets|instrument|finder|summary|details/i.test(u)&&!/_mirror/.test(u))beacon('['+cur+'] xhr '+x.__m+' '+u.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*/,'').slice(0,90)+' -> '+x.status+' ('+(x.responseType===''||x.responseType==='text'?(x.responseText||'').length:'blob')+' bytes)')});return S.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u){var s=String(u&&u.url||u);return F.apply(this,arguments).then(function(r){if(/watchlist|markets|instrument|finder/i.test(s)&&!/_mirror/.test(s))beacon('['+cur+'] fetch '+s.replace(/^https?:\/\/[^/]+/,'').replace(/\?.*/,'').slice(0,90)+' -> '+r.status);return r})};
  function realClick(el){['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){el.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window,button:0}))})}
  function nav(label){var el=[].slice.call(document.querySelectorAll('.platform-navigation *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)===label})[0];if(!el)return false;realClick(el.closest('li,a,button')||el);return true}
  function screenErr(){var b=document.body.innerText.replace(/\s+/g,' ');var m=b.match(/.{0,60}unexpected error.{0,80}/i);return m?m[0]:'(no error text on screen)'}
  function rows(){return document.querySelectorAll('.ig-grid_row').length}
  var lists=['My Watchlist','Popular Markets','24 Hour Shares','New Markets','Weekend Markets','Recently Traded'];
  lists.forEach(function(name,i){
    setTimeout(function(){cur=name;beacon('--- click "'+name+'": '+nav(name))},6000+i*7000);
    setTimeout(function(){beacon('['+name+'] after 5s: rows='+rows()+' | '+screenErr())},11000+i*7000);
  });
})();

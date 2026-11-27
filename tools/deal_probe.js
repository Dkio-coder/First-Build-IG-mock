/* TEMPORARY probe (never shipped): open EUR/USD, open the Deal tab, press Buy; log requests/replies and what the ticket shows. */
(function(){
  var RELOADED=(function(){try{return sessionStorage.getItem('dp_reloaded')==='1'}catch(e){return false}})();
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon('REJ '+String(e.reason&&(e.reason.message||e.reason)).slice(0,200))});
  var watch=/orders\/positions|executionreport|margin|workingorders|confirm/i;
  var X=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=String(u);return X.apply(this,arguments)};
  XMLHttpRequest.prototype.send=function(b){var x=this,u=x.__u;
    if(watch.test(u)&&!/_mirror|__drv/.test(u)){var bd=b?String(b).slice(0,500):'';
      x.addEventListener('loadend',function(){var rt=x.responseType,t=(rt===''||rt==='text')?(x.responseText||'').slice(0,300):'('+rt+')';
        beacon('XHR '+x.__m+' '+u.replace(/^https?:\/\/[^/]+/,'').slice(0,90)+' -> '+x.status+(bd?' | body: '+bd:'')+' | reply: '+t)})}
    return S.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);var p=F.apply(this,arguments);
    if(watch.test(s)&&!/_mirror|__drv/.test(s)){p.then(function(r){beacon('FETCH '+((o&&o.method)||'GET')+' '+s.replace(/^https?:\/\/[^/]+/,'').slice(0,90)+' -> '+r.status)})}return p};
  function ticketText(){var t=document.querySelector('.ig-market-view')||document.body;return (t.innerText||'').replace(/\s+/g,' ').slice(0,520)}
  if(RELOADED){ // after the reload: open Positions and read the row (positions now come from the list, with their market data)
    [12000,20000,28000].forEach(function(ms){setTimeout(function(){ if(ms===12000) beacon('after reload: Positions menu '+click('Positions')); var v=document.body.innerText.replace(/\s+/g,' ');var k=v.indexOf('MARKET SIZE');beacon('ROW after reload @'+ms/1000+'s: '+(k>=0?v.slice(k,k+170):'(no table) '+v.slice(0,120)))},ms)});
    return;
  }
  var tries=0;
  var iv=setInterval(function(){tries++; if(document.querySelector('.ig-market-view')||tries>14){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis).filter(function(r){return /EUR\/USD/.test(txt(r))})[0];
    if(row){(row.querySelector('.ig-grid_cell')||row).click()} else {click('FX')}},2500);
  setTimeout(function(){beacon('Deal tab: '+click('Deal'))},16000);
  setTimeout(function(){beacon('TICKET: '+ticketText());
    var bs=[].slice.call(document.querySelectorAll('.ig-market-view button,.ig-market-view [role=button]')).filter(vis).map(function(b){return '['+txt(b).replace(/\s+/g,' ').slice(0,30)+']'});beacon('BUTTONS: '+bs.join(' '))},21000);
  setTimeout(function(){var b=[].slice.call(document.querySelectorAll('.ig-market-view button,.ig-market-view [role=button]')).filter(vis).filter(function(b){return /^\s*buy\b/i.test(txt(b))})[0]; beacon('select Buy: '+(b?txt(b).replace(/\s+/g,' ').slice(0,30):'no buy button')); if(b) b.click()},23000);
  setTimeout(function(){var b=[].slice.call(document.querySelectorAll('.ig-market-view button')).filter(vis).filter(function(b){return /place deal/i.test(txt(b))})[0]; beacon('Place deal: '+(b?('found, disabled='+b.disabled):'not found')); if(b) b.click()},26000);
  setTimeout(function(){beacon('Positions menu: '+click('Positions'))},34000);
  setTimeout(function(){var v=document.body.innerText.replace(/\s+/g,' ');var k=v.indexOf('MARKET SIZE');beacon('ROW before reload: '+v.slice(k,k+170))},44000);
  setTimeout(function(){beacon('RELOADING');try{sessionStorage.setItem('dp_reloaded','1')}catch(e){}location.reload()},46000);
})();

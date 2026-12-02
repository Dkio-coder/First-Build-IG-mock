/* TEMPORARY probe (never shipped): use the Order tab of the ticket for real (limit order), then read Orders and delete it. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  var X=XMLHttpRequest.prototype.open,S=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=String(u);return X.apply(this,arguments)};
  XMLHttpRequest.prototype.send=function(b){var x=this,u=x.__u; if(/workingorders\/otc|executionreport/.test(u)){var bd=b?String(b).slice(0,420):'';x.addEventListener('loadend',function(){beacon('XHR '+x.__m+' '+u.replace(/^https?:\/\/[^/]+/,'').slice(0,60)+' -> '+x.status+(bd?' | body: '+bd:''))})} return S.apply(this,arguments)};
  var tries=0, iv=setInterval(function(){tries++; if(document.querySelector('.ig-market-view')||tries>14){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis).filter(function(r){return /EUR\/USD/.test(txt(r))})[0];
    if(row){(row.querySelector('.ig-grid_cell')||row).click()} else {click('FX')}},2500);
  setTimeout(function(){beacon('Order tab: '+click('Order'))},18000);
  setTimeout(function(){var v=document.querySelector('.ig-market-view');var inputs=[].slice.call(v.querySelectorAll('input')).filter(vis).map(function(i){return (i.name||i.getAttribute('aria-label')||i.placeholder||i.type)+'='+i.value});
    beacon('ORDER TICKET inputs: '+inputs.join(' ; ')); var bs=[].slice.call(v.querySelectorAll('button,[role=button]')).filter(vis).map(function(b){return '['+txt(b).replace(/\s+/g,' ').slice(0,26)+']'}).join('');beacon('ORDER TICKET buttons: '+bs.slice(0,420))},22000);
  function setVal(inp,v){var d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');d.set.call(inp,v);['input','change','blur'].forEach(function(t){inp.dispatchEvent(new Event(t,{bubbles:true}))})}
  setTimeout(function(){var v=document.querySelector('.ig-market-view');var ins=[].slice.call(v.querySelectorAll('input')).filter(vis);
    beacon('set level on input #2: '+(ins[1]?'yes':'no')); if(ins[1]){ins[1].focus();setVal(ins[1],'1.05')}},24000);
  setTimeout(function(){var b=[].slice.call(document.querySelectorAll('.ig-market-view button,.ig-market-view [role=button]')).filter(vis).filter(function(b){return /^\s*buy\b/i.test(txt(b))})[0];beacon('select Buy: '+(b?'yes':'no'));if(b)b.click()},27000);
  setTimeout(function(){var all=[].slice.call(document.querySelectorAll('.ig-market-view button,.ig-market-view [role=button]')).filter(vis).map(function(b){return '['+txt(b).replace(/\s+/g,' ').slice(0,30)+(b.disabled?'(disabled)':'')+']'}).join('');beacon('BUTTONS now: '+all.slice(0,520));var b=[].slice.call(document.querySelectorAll('.ig-market-view button')).filter(vis).filter(function(b){return /place|submit|order/i.test(txt(b))&&!/sell|buy|good till|normal/i.test(txt(b))})[0];beacon('Place order: '+(b?('found '+txt(b)+' disabled='+b.disabled):'not found'));var v=document.querySelector('.ig-market-view');var er=(v.innerText||'').match(/(should|must|invalid|error|required|least)[^.]{0,80}/i);beacon('validation text: '+(er?er[0]:'-'));if(b)b.click()},30000);
  setTimeout(function(){var els=[].slice.call(document.querySelectorAll('[class*=transaction-state],[class*=ticket-confirms],[class*=toast]')).filter(vis).map(function(e){return txt(e).replace(/\s+/g,' ').slice(0,90)});beacon('CONFIRM: '+els.slice(0,3).join(' || '))},34000);
  setTimeout(function(){beacon('Orders menu: '+click('Orders'))},36000);
  setTimeout(function(){var v=document.body.innerText.replace(/\s+/g,' ');var k=v.indexOf('Orders Add to workspace');beacon('ORDERS VIEW: '+(k>=0?v.slice(k,k+230):v.slice(0,160)))},42000);
})();

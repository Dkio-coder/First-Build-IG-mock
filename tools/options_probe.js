/* TEMPORARY probe (never shipped): open an asset, click 'Options' in its panel, then try Deal / Order / Info. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1700))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function T(){return '['+Math.round((Date.now()-t0)/1000)+'s] '}var t0=Date.now();
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon(T()+'ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon(T()+'REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,4).join(' | '))});
  var ce=console.error;console.error=function(){try{beacon(T()+'console.error '+[].slice.call(arguments).map(function(x){return x&&x.stack?x.stack.split('\n').slice(0,2).join(' | '):String(x)}).join(' ').slice(0,300))}catch(e){}return ce.apply(console,arguments)};
  function view(){return document.querySelector('.ig-market-view')}
  function panelText(){var v=view();return v?v.innerText.replace(/\s+/g,' ').slice(0,520):'(no market view)'}
  function inView(label){var v=view();if(!v)return null;return [].slice.call(v.querySelectorAll('*')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)===label})[0]}
  function tab(label){var el=inView(label);beacon(T()+'CLICK '+label+': '+(el?(el.tagName+'.'+String(el.className).slice(0,60)):'NOT FOUND in panel'));if(el)el.click()}
  setTimeout(function(){beacon(T()+'CLICK sidebar Options: '+click('Options'))},4500);
  setTimeout(function(){var fl=document.querySelector('.ig-flyout');beacon(T()+'FLYOUT text: '+(fl?fl.innerText.replace(/\s+/g,' ').slice(0,420):'(none)'));
    var rows=[].slice.call(document.querySelectorAll('.ig-flyout .ig-grid_row, .ig-flyout li, .ig-flyout [class*=row]')).filter(vis);beacon(T()+'rows found: '+rows.length+(rows[0]?' first="'+txt(rows[0]).slice(0,80)+'" class='+String(rows[0].className).slice(0,50):''))},10000);
  function realClick(el){['pointerdown','mousedown','pointerup','mouseup','click'].forEach(function(t){el.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window,button:0}))})}
  setTimeout(function(){var el=[].slice.call(document.querySelectorAll('.ig-flyout *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='US Tech 100'})[0];
    if(!el){beacon(T()+'US Tech 100 not found');return}
    var chain=[],p=el;for(var i=0;i<6&&p;i++){chain.push(p.tagName+'.'+String(p.className).trim().split(/\s+/).slice(0,2).join('.'));p=p.parentElement}
    beacon(T()+'row chain: '+chain.join(' < '));
    var row=el.closest('.mfe-search-browse-row')||el.parentElement;beacon(T()+'REAL click on '+row.className.toString().slice(0,60));realClick(row)},12000);
  setTimeout(function(){var el=[].slice.call(document.querySelectorAll('.ig-flyout *')).filter(function(e){return vis(e)&&/^Daily\s*-\s*Expires/.test(txt(e))&&txt(e).length<40}).sort(function(a,b){return txt(a).length-txt(b).length})[0];
    if(!el){beacon(T()+'expiry row not found');return}
    var row=el.closest('li,[class*=row]')||el.parentElement;beacon(T()+'REAL click expiry: '+txt(el)+' via '+row.tagName+'.'+String(row.className).slice(0,60));realClick(row)},17000);
  setTimeout(function(){var d=document.querySelector('.ig-flyout_detail-wrapper,.ig-flyout_market-view-wrapper');
    beacon(T()+'DETAIL pane: '+(d?d.innerText.replace(/\s+/g,' ').slice(0,900):'(none)'));
    var cls=[].slice.call(document.querySelectorAll('[class*=ig-options],[class*=options-ticket],[class*=market-view]')).filter(vis).map(function(e){return String(e.className).split(' ')[0]}).filter(function(v,i,a){return a.indexOf(v)===i}).slice(0,10);beacon(T()+'option/market classes visible: '+cls.join(' ; '))},24000);
  function anyTab(label){var d=document.querySelector('.ig-flyout_detail-wrapper')||document.body;return [].slice.call(d.querySelectorAll('*')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)===label})[0]}
  [['Deal',26000,31000],['Order',32000,37000],['Info',38000,43000]].forEach(function(x){setTimeout(function(){var e=anyTab(x[0]);beacon(T()+'CLICK '+x[0]+': '+(e?e.tagName+'.'+String(e.className).slice(0,50):'NOT FOUND'));if(e)realClick(e)},x[1]);setTimeout(function(){var d=document.querySelector('.ig-flyout_detail-wrapper');beacon(T()+'DETAIL after '+x[0]+': '+(d?d.innerText.replace(/\s+/g,' ').slice(0,520):'(none)'))},x[2])});
})();

/* TEMPORARY probe (never shipped): checks the sidebar categories and the asset-panel tabs. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1200))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  setTimeout(function(){var nav=document.querySelector('.platform-navigation');
    var items=nav?[].slice.call(nav.querySelectorAll('[class*=navigation_item-text],[class*=item-text]')).filter(vis).map(txt):[];
    beacon('SIDEBAR visible items: '+items.join(' / '));
    beacon('SIDEBAR contains IPOs: '+(nav?/IPOs/.test(nav.innerText):'n/a')+' (watchlist entries are listed under WATCHLISTS)')},9000);
  setTimeout(function(){click('Indices')},10000);
  setTimeout(function(){var hit=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&/US Tech 100/.test(txt(e))&&e.children.length<=3&&txt(e).length<60})[0];if(hit){(hit.closest('[class*=row],li,tr,a,button')||hit).click()}},13000);
  setTimeout(function(){var tabs=[].slice.call(document.querySelectorAll('.ig-market-view_drawer-tab'));
    beacon('PANEL tabs (all in DOM): '+tabs.map(function(t){return txt(t)+(getComputedStyle(t).display==='none'?'[hidden]':'')}).join(' / '));
    beacon('PANEL tabs visible to the user: '+tabs.filter(vis).map(txt).join(' / '));var ps=[].slice.call(document.querySelectorAll('.contract-picker .tabs-nav_tab'));beacon('HEADER contract-picker tabs: '+ps.map(function(t){return txt(t)+(getComputedStyle(t).display==='none'?'[hidden]':'')}).join(' / ')+' | visible: '+(ps.filter(vis).map(txt).join(' / ')||'none'))},24000);
})();

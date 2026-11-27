/* TEMPORARY probe (never shipped): FX list columns and the stream fields behind them. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  setTimeout(function(){click('FX')},6000);
  setTimeout(function(){
    var hdr=[].slice.call(document.querySelectorAll('.ig-grid_header-cell,.ig-grid_head,[class*=grid_header]')).filter(vis).map(txt).join(' | ');
    beacon('HEADER: '+hdr.slice(0,200));
    var rows=[].slice.call(document.querySelectorAll('.ig-grid_row')).filter(vis).slice(0,3).map(function(r){return [].slice.call(r.querySelectorAll('.ig-grid_cell')).map(function(c){return txt(c)||'_'}).join(' / ')});
    beacon('ROWS: '+rows.join(' || '));
    var its=(window.__lsItems||[]).filter(function(x){return /^(PRICE|MARKET_V4)/.test(x)});
    var seen={}; its.forEach(function(x){var k=x.split(':')[0]; if(seen[k]) return; seen[k]=1; var f=x.split(' | ').slice(1).join(' | ').split(',');
      beacon('FIELDS of '+k+' ('+f.length+'): '+f.filter(function(n){return /CHG|CHANGE|PCT|PERCENT|HIGH|LOW|MID|NET|CLOSE|REF|OPEN|STATUS/i.test(n)}).join(',')+' ...ALL: '+f.join(',').slice(0,1500))});
  },22000);
})();

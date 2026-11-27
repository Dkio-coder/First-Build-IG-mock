/* TEMPORARY probe (never shipped): checks that third-party prices reach the list cells and the deal ticket. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1500))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  window.addEventListener('unhandledrejection',function(e){beacon('REJ '+String(e.reason&&(e.reason.stack||e.reason.message||e.reason)).split('\n').slice(0,3).join(' | '))});
  var X=XMLHttpRequest.prototype.open;
  var F=window.fetch;window.fetch=function(u,o){var s=String(u&&u.url||u);var body=o&&o.body;return F.apply(this,arguments).then(function(r){if(/_mirror\/prices/.test(s)){var c=r.clone();c.json().then(function(j){var req=[];try{req=JSON.parse(body).items}catch(e){}beacon('prices: asked '+req.length+' items e.g. '+req.slice(0,2).join(' , ')+' | got '+Object.keys(j.items||{}).length+' e.g. '+JSON.stringify(j.items&&j.items[Object.keys(j.items)[0]]||{}).slice(0,120))})}return r})};
  function rows(name){return [].slice.call(document.querySelectorAll('.ig-grid_row')).filter(function(r){return vis(r)&&new RegExp(name).test(txt(r))})}
  setTimeout(function(){click('Cryptocurrency')},5000);
  setTimeout(function(){beacon('LS subscriptions seen: '+JSON.stringify(window.__lsSeen||{}))},24000);
  setTimeout(function(){beacon('PRICE sub: '+JSON.stringify(window.__lsPrice||{}))},30000);
  setTimeout(function(){beacon('LS subscriptions seen (later): '+JSON.stringify(window.__lsSeen||{}))},36000);
  setTimeout(function(){var r=rows('Bitcoin');beacon('LIST rows matching Bitcoin: '+r.length+(r[0]?' | cells: '+[].slice.call(r[0].querySelectorAll('.ig-grid_cell')).map(txt).join(' / ').slice(0,200):''))},13000);
  setTimeout(function(){var r=rows('Bitcoin');beacon('LIST (later) '+(r[0]?[].slice.call(r[0].querySelectorAll('.ig-grid_cell')).map(txt).join(' / ').slice(0,200):'no row'))},19000);
  setTimeout(function(){var r=rows('Bitcoin');if(r[0]){var c=r[0].querySelector('.cell-market-name')||r[0];c.click();beacon('clicked Bitcoin row')}},21000);
  setTimeout(function(){var d=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='Deal'})[0];if(d)d.click();beacon('clicked Deal tab: '+!!d)},27000);
  setTimeout(function(){var d=[].slice.call(document.querySelectorAll('body *')).filter(function(e){return vis(e)&&e.children.length===0&&txt(e)==='Deal'})[0];var p=d;for(var k=0;k<14&&p&&p.parentElement;k++){p=p.parentElement;if(p.innerText&&p.innerText.length>260&&p.getBoundingClientRect().width>250)break}
    beacon('TICKET '+(p?p.innerText.replace(/\s+/g,' ').slice(0,420):'(none)'))},34000);
  setTimeout(function(){var r=rows('Bitcoin');beacon('LIST after ticket: '+(r[0]?[].slice.call(r[0].querySelectorAll('.ig-grid_cell')).map(txt).join(' / ').slice(0,200):'no row'))},38000);
})();

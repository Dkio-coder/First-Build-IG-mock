/* TEMPORARY probe (never shipped): the News tab of EUR/USD and of Apple. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1900))}catch(e){}}
  function txt(e){return (e.textContent||'').trim()}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function click(label){var els=[].slice.call(document.querySelectorAll('a,li,div,span,button')).filter(function(e){return txt(e)===label&&vis(e)&&e.children.length<4});if(els[0]){els[0].click();return true}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message)});
  var opened=[]; window.open=function(u,t){opened.push(u);beacon('window.open -> '+String(u).slice(0,110));return null};
  function openRow(rx,cat){var tries=0,iv=setInterval(function(){tries++; if(tries>12){clearInterval(iv);return}
    var row=[].slice.call(document.querySelectorAll('li.ig-grid_row')).filter(vis).filter(function(r){return rx.test(txt(r))})[0];
    if(row){clearInterval(iv);(row.querySelector('.ig-grid_cell')||row).click()} else {click(cat)}},2500)}
  function newsDump(tag){var v=document.querySelector('.ig-market-view'); var items=[].slice.call((v||document).querySelectorAll('.ig-news_item')).map(function(i){return (i.querySelector('.ig-news_headline-timestamp')?txt(i.querySelector('.ig-news_headline-timestamp')):'?')+' '+(i.querySelector('.ig-news_headline')||{textContent:'?'}).textContent.trim().slice(0,70)});
    var msg=v&&v.querySelector('.contract-news_message'); beacon(tag+': '+items.length+' headlines'+(msg?' | MESSAGE: '+txt(msg):'')+' || '+items.slice(0,5).join(' || '))}
  openRow(/EUR\/USD/,'FX');
  setTimeout(function(){click('News')},20000);
  setTimeout(function(){newsDump('EUR/USD NEWS')},30000);
  setTimeout(function(){var it=document.querySelector('.ig-market-view .ig-news_item'); if(it){beacon('clicking first headline');it.click()}},33000);
  setTimeout(function(){beacon('after click: opened='+opened.length+' | article view open: '+!!document.querySelector('.ig-news-article'))},36000);
  setTimeout(function(){openRow(/Apple/,'Shares')},38000);
  setTimeout(function(){click('News')},58000);
  setTimeout(function(){newsDump('APPLE NEWS')},68000);
})();

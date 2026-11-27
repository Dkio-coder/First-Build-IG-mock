/* TEMPORARY probe (never shipped): compare TradingView widgets that could serve as a SHORT price strip. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1200))}catch(e){}}
  function R(e){var b=e.getBoundingClientRect();return Math.round(b.width)+'x'+Math.round(b.height)}
  var cands=[
    ['single-quote','embed-widget-single-quote.js',{symbol:'FX:EURUSD',width:'100%',colorTheme:'light',isTransparent:true,locale:'en'}],
    ['single-quote-compact-width-350','embed-widget-single-quote.js',{symbol:'FX:EURUSD',width:350,colorTheme:'light',isTransparent:true,locale:'en'}]
  ];
  setTimeout(function(){
    var wrap=document.createElement('div'); wrap.style.cssText='position:fixed;left:0;top:0;width:560px;z-index:2147483600;background:#eee;padding:4px';
    cands.forEach(function(c,i){
      var box=document.createElement('div'); box.id='cand'+i; box.style.cssText='background:#fff;margin:0 0 6px;border:1px solid #c33';
      var lab=document.createElement('div'); lab.textContent=c[0]; lab.style.cssText='font:11px system-ui;background:#fde;color:#900'; box.appendChild(lab);
      var holder=document.createElement('div'); holder.className='tradingview-widget-container'; holder.id='holder'+i;
      var w=document.createElement('div'); w.className='tradingview-widget-container__widget'; holder.appendChild(w);
      var s=document.createElement('script'); s.async=true; s.src='https://s3.tradingview.com/external-embedding/'+c[1]; s.innerHTML=JSON.stringify(c[2]); holder.appendChild(s);
      box.appendChild(holder); wrap.appendChild(box);
    });
    document.body.appendChild(wrap);
  },3000);
  setTimeout(function(){
    cands.forEach(function(c,i){var box=document.getElementById('cand'+i),h=document.getElementById('holder'+i);
      var f=box&&box.querySelector('iframe'); beacon(c[0]+': box '+(box?R(box):'-')+' holder '+(h?R(h):'-')+' iframe '+(f?R(f):'none')+' holderStyleHeight='+(h?h.style.height:'')) });
  },50000);
})();

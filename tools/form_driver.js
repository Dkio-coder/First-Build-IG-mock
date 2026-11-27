/* TEMPORARY test driver (never shipped): fills each onboarding step with fake values, clicks Next, logs what happens. */
(function(){
  var LOG=[],tick=0,lastHead='';
  function log(s){if(/reddit|optimizely|imizely|taboola|telemetry|_next\/data|\.json -> |google|doubleclick|tiktok|bing|clarity/i.test(s)&&!/productapp|clientsecurity/.test(s))return;LOG.push(s);render();try{new Image().src='/__drv?m='+encodeURIComponent(s.slice(0,300))}catch(e){}}
  function render(){var d=document.getElementById('__drv');if(!d){d=document.createElement('pre');d.id='__drv';d.style.cssText='position:fixed;top:0;right:0;width:620px;max-height:100vh;overflow:hidden;background:#111;color:#0f0;font:11px/1.25 monospace;z-index:99999999;margin:0;padding:6px;white-space:pre-wrap';document.body.appendChild(d)}d.textContent=LOG.slice(-60).join('\n')}
  function setVal(el,v){if(el.tagName==='INPUT'&&/text|tel|email|password|^$/.test(el.type||'')){try{el.focus();el.select();if(document.execCommand('insertText',false,v)&&el.value){return}}catch(e){}}var proto=el.tagName==='SELECT'?HTMLSelectElement.prototype:(el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype);Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);['input','change','blur'].forEach(function(t){el.dispatchEvent(new Event(t,{bubbles:true}))})}
  function vis(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0}
  function head(){var hs=[].slice.call(document.querySelectorAll('h1,h2,h3')).filter(function(h){return !/IG Onboarding/i.test(h.textContent)});return (location.pathname.split('/').pop()||'')+' | '+(hs[0]?hs[0].textContent.trim().slice(0,45):'')}
  function fake(el){var n=((el.name||'')+' '+(el.id||'')+' '+(el.placeholder||'')+' '+(el.type||'')+' '+(el.getAttribute('aria-label')||'')).toLowerCase();
    if(/dd\/mm\/yyyy/.test(n))return '15061990';if(/accountancy/.test(n))return 'Accountancy';if(/account manager/.test(n))return 'Account manager';if(/email/.test(n))return 'test.user@example.com';if(/pass/.test(n))return 'Testpass1';if(/phone|mobile|number|tel/.test(n)&&!/passport|identif|tax|national/.test(n))return '123456789';
    if(/day|dd/.test(n))return '15';if(/month|mm/.test(n))return '06';if(/year|yyyy/.test(n))return '1990';if(/post|zip/.test(n))return '50000';if(/passport|identif|national|tin|ssn|tax/.test(n))return 'A1234567';
    return 'Test'}
  function step(){
    tick++; var h=head();
    if(h!==lastHead){log('=== STEP: '+h+' @'+tick);lastHead=h;window.__st=tick}
    var ins=[].slice.call(document.querySelectorAll('input,select,textarea')).filter(vis);
    var rep=[];
    ins.forEach(function(el){
      var t=(el.type||'').toLowerCase();
      if(t==='hidden'||t==='submit'||t==='button')return;
      if(t==='checkbox'){if(!el.checked){el.click();rep.push('chk:'+(el.name||el.id))}return}
      if(t==='radio'){return}
      if(el.tagName==='SELECT'){if(!el.value||/select|choose/i.test(el.options[el.selectedIndex]&&el.options[el.selectedIndex].text)){var o=[].slice.call(el.options).filter(function(o){return o.value&&!/select|choose/i.test(o.text)})[0];if(o){setVal(el,o.value);rep.push('sel:'+(el.name||el.id)+'='+o.text.slice(0,15))}}return}
      if(/former/i.test((el.name||'')+(el.id||''))){return}
      if(!el.value){setVal(el,fake(el));rep.push((el.name||el.id||el.placeholder||t)+'='+el.value)}
    });
    // radio groups: click first of each unnamed-group
    var seen={};[].slice.call(document.querySelectorAll('input[type=radio]')).filter(vis).forEach(function(r){if(!seen[r.name]&&![].slice.call(document.getElementsByName(r.name)).some(function(x){return x.checked})){r.click();rep.push('radio:'+r.name)}seen[r.name]=1});
    if(rep.length)log(' filled: '+rep.join(', ').slice(0,230));
    if(tick===window.__st+6){[].slice.call(document.querySelectorAll('input,select')).filter(vis).forEach(function(el){var c=el.closest('[data-name],[class*=Field],[class*=field],div');var p=c&&c.parentElement?c.parentElement:c;log(' FIELD '+(el.name||el.id||el.type)+' val="'+(el.type==='password'?'***':el.value)+'" invalid='+el.getAttribute('aria-invalid')+' | '+((p&&p.innerText)||'').replace(/\s+/g,' ').slice(0,110))});
      var b=[].slice.call(document.querySelectorAll('button')).filter(vis).map(function(x){return x.textContent.trim().slice(0,14)+(x.disabled?'[disabled]':'')});log(' BUTTONS '+b.join(' / '))}
    var errs=[].slice.call(document.querySelectorAll('[class*=rror],[role=alert],[class*=nvalid]')).filter(vis).map(function(e){return e.textContent.trim()}).filter(function(t){return t&&t.length<110});
    if(errs.length)log(' ERRORS: '+errs.slice(0,4).join(' | ').slice(0,230));
    var btn=[].slice.call(document.querySelectorAll('button,[role=button],a')).filter(vis).filter(function(b){return /^(next|continue|submit|create account|agree|accept)/i.test(b.textContent.trim())})[0];
    var sug=[].slice.call(document.querySelectorAll('[role=option],[class*=uggest] li,[class*=uggest] button,[class*=uggest] div,[class*=ropdown] li,ul[role=listbox] li')).filter(vis)[0];
    if(sug){log(' suggestion: '+sug.textContent.trim().slice(0,30));sug.click();sug.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));sug.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}))}
    window.__pk=window.__pk||{};
    if(btn&&btn.disabled&&tick%2===0&&!window.__pk[lastHead]){ // choice pages: pick the first visible option (radio / role=radio / option buttons / dropdown)
      var opt=[].slice.call(document.querySelectorAll('[role=radio],label:has(input[type=radio]),[class*=adio] label,[class*=ption] label,[class*=ption] button,[class*=hoice] button')).filter(vis).filter(function(o){return o!==btn&&!/^(next|back|previous)/i.test(o.textContent.trim())})[0];
      if(opt){window.__pk[lastHead]=1;log(' pick: '+opt.textContent.trim().slice(0,30));opt.click()}
    }
    if(btn&&tick%3===0){log(' (btn disabled='+!!btn.disabled+' aria='+btn.getAttribute('aria-disabled')+')');log(' click: '+btn.textContent.trim().slice(0,20)+(btn.disabled?' (DISABLED)':''));btn.click()}
  }
  window.addEventListener('unhandledrejection',function(e){log('REJ '+String(e.reason&&(e.reason.message||e.reason)).slice(0,90)+' @ '+String(e.reason&&e.reason.stack||'').split('\n').slice(1,3).map(function(x){return x.trim().replace(/https?:\/\/[^ ]*\//,'').slice(0,70)}).join(' < '))});
  var X=window.XMLHttpRequest.prototype.open,S=window.XMLHttpRequest.prototype.send;
  window.XMLHttpRequest.prototype.open=function(m,u){this.__m=m;this.__u=u;return X.apply(this,arguments)};
  window.XMLHttpRequest.prototype.send=function(){var x=this;x.addEventListener('loadend',function(){log(' xhr '+x.__m+' '+String(x.__u).replace(/\?.*/,'').slice(-48)+' -> '+x.status)});return S.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u){var a=arguments;return F.apply(this,a).then(function(r){log(' fetch '+String(u).replace(/\?.*/,'').slice(-48)+' -> '+r.status);return r})};
  setTimeout(function(){setInterval(step,1500)},4000);
})();

/* TEMPORARY probe (never shipped): Dark on Live must not touch Demo (and the other way round). */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,900))}catch(e){}}
  var ph=(function(){try{return sessionStorage.getItem('ts_phase')||'0'}catch(e){return '0'}})();
  function set(v){try{sessionStorage.setItem('ts_phase',v)}catch(e){}}
  function theme(){return document.body.classList.contains('dark-theme')?'DARK':(document.body.classList.contains('light-theme')?'LIGHT':'?')}
  function acct(){var t=document.body.innerText.replace(/\s+/g,' ');return (t.match(/Acc no\.: (\w+)/)||[])[1]}
  function put(theme){return fetch('/usermanagement/preferences/platform',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({theme:theme})})}
  if(ph==='0'){ setTimeout(function(){beacon('PHASE0 account='+acct()+' theme at load='+theme());put('DARK').then(function(){set('1');beacon('PHASE0 saved DARK on '+acct());location.href='/_ext/demo.ig.com/myig/goto/demo-wtpv2?secureToken=&accountId=MIRR0D'})},9000) }
  else if(ph==='1'){ setTimeout(function(){beacon('PHASE1 account='+acct()+' theme='+theme()+'  (expect Demo to still be LIGHT)');put('DEFAULT').then(function(){set('2');beacon('PHASE1 saved LIGHT(DEFAULT) on '+acct());location.href='/myig/goto/wtpv2?secureToken=&accountId=MIRR0R'})},9000) }
  else if(ph==='2'){ setTimeout(function(){beacon('PHASE2 account='+acct()+' theme='+theme()+'  (expect Live to still be DARK)');set('3')},9000) }
})();

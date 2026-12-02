/* TEMPORARY probe (never shipped): what does the MyIG dashboard show with a Live and a Demo account? */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  window.addEventListener('error',function(e){beacon('ERR '+e.message+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno)});
  var X=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){if(/client-account|clientsecurity\/accounts/.test(String(u)))beacon('xhr '+m+' '+String(u).replace(/^https?:\/\/[^/]+/,'').slice(0,110));return X.apply(this,arguments)};
  var F=window.fetch;window.fetch=function(u){var s=String(u&&u.url||u);if(/client-account|clientsecurity\/accounts/.test(s))beacon('fetch '+s.replace(/^https?:\/\/[^/]+/,'').slice(0,110));return F.apply(this,arguments)};
  setTimeout(function(){
    var t=document.body.innerText.replace(/\s+/g,' ');
    beacon('URL '+location.pathname); beacon('TEXT '+t.slice(0,1500));
    var el=[].slice.call(document.querySelectorAll('a,button')).filter(function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&/trade|open|platform|account|demo|live|wtp/i.test((e.innerText||'')+(e.getAttribute('href')||''))}).slice(0,18).map(function(e){return e.tagName+' "'+(e.innerText||'').replace(/\s+/g,' ').slice(0,40)+'" -> '+(e.getAttribute('href')||'(no href)').slice(0,80)});
    beacon('CLICKABLES: '+el.join(' || '));
    var b=[].slice.call(document.querySelectorAll('[data-e2e=openPlatformButton],[data-e2e=openPlatformDropdownLink],.segmented-button button')).map(function(e){return (e.innerText||'').replace(/\s+/g,' ').trim().slice(0,40)+(e.getBoundingClientRect().width>0?'':' [hidden]')});
    beacon('OPEN-PLATFORM BUTTONS: '+JSON.stringify(b));
    var btn=document.querySelectorAll('[data-e2e=openPlatformButton]');
    window.open=function(u,t){beacon('window.open('+u+', '+t+')');return null};
    window.addEventListener('unhandledrejection',function(e){beacon('REJ '+String(e.reason&&(e.reason.message||e.reason)).slice(0,200))});
    [0,1].forEach(function(i){beacon('clicking account button #'+i+': '+(btn[i]?'yes':'none')); if(btn[i]) btn[i].click()});
  },15000);
  setTimeout(function(){beacon('AFTER CLICK url: '+location.pathname+location.search.slice(0,60))},22000);
})();

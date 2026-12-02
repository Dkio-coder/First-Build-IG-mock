/* TEMPORARY probe (never shipped): list every streaming item/fields the platform subscribes to. */
(function(){
  function beacon(s){try{new Image().src='/__drv?m='+encodeURIComponent(String(s).slice(0,1800))}catch(e){}}
  setTimeout(function(){
    var s=window.__lsSeen||{}; var k=Object.keys(s); beacon('lsSeen keys: '+k.length);
    k.forEach(function(x){var v=s[x];beacon('ITEM '+x.slice(0,80)+' => '+(typeof v==='string'?v:JSON.stringify(v)).slice(0,500))});
  },14000);
})();

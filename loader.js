(function(){
var me=document.currentScript,B=me.src.replace(/[^\/]*$/,''),v='?v='+Date.now().toString(36).slice(0,-3);
var host=document.getElementById('ffs-root');if(!host)return;
fetch(B+'ffs.html'+v,{cache:'no-cache'}).then(function(r){return r.text()}).then(function(h){
 host.innerHTML=h.split('{{B}}').join(B);
 var ss=host.querySelectorAll('script');
 ss.forEach(function(o){var n=document.createElement('script');for(var i=0;i<o.attributes.length;i++)n.setAttribute(o.attributes[i].name,o.attributes[i].value);n.text=o.text;o.parentNode.replaceChild(n,o);});
});})();

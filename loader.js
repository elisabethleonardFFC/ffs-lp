(function(){var D='https://elisabethleonardffc.github.io/ffs-lp/',me=document.currentScript,B=(me&&me.src)?me.src.replace(/[^\/]*$/,''):D;
function go(){var host=document.getElementById('ffs-root');if(!host||host.dataset.ffs)return;host.dataset.ffs='1';
fetch(B+'ffs.html?v='+Date.now().toString(36),{cache:'no-cache'}).then(function(r){return r.text()}).then(function(h){host.innerHTML=h.split('{{B}}').join(B);
host.querySelectorAll('script').forEach(function(o){var n=document.createElement('script');for(var i=0;i<o.attributes.length;i++)n.setAttribute(o.attributes[i].name,o.attributes[i].value);n.text=o.text;o.parentNode.replaceChild(n,o);});}).catch(function(e){host.innerHTML='<p style="padding:40px;text-align:center">Page failed to load. Please refresh.</p>';console.error('FFS loader',e)});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
window.addEventListener('mercury:load',go);})();

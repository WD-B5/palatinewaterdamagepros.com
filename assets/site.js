(function(){var tk=document.querySelector('.ticker');if(tk){var a=(tk.getAttribute('data-items')||'').split('|'),tr=tk.querySelector('.ticker-track'),h='';for(var k=0;k<2;k++){for(var i=0;i<a.length;i++){h+='<span>'+a[i]+'</span>';}}if(tr)tr.innerHTML=h;}
var o=document.getElementById('mmopen'),c=document.getElementById('mmclose'),m=document.getElementById('mobile-menu');if(!o||!m)return;
function set(v){m.classList.toggle('open',v);o.setAttribute('aria-expanded',v?'true':'false');document.documentElement.style.overflow=v?'hidden':'';}
o.addEventListener('click',function(){set(true)});c.addEventListener('click',function(){set(false)});
m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});})();
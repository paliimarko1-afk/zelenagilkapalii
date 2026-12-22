(function(){var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
// scroll progress + parallax var
var bar=d.createElement('div');bar.className='zg-progress';d.body.appendChild(bar);var tick=false;
function onS(){if(tick)return;tick=true;requestAnimationFrame(function(){var y=scrollY,h=d.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')';if(!reduce&&y<1400)d.documentElement.style.setProperty('--sy',y);tick=false;});}
addEventListener('scroll',onS,{passive:true});onS();
// heading word reveal (plain-text h2 only)
var hs=[].filter.call(d.querySelectorAll('main h2'),function(h){return !h.childElementCount&&h.textContent.trim()});
hs.forEach(function(h){var i=0;h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="w"><span style="--i:'+(i++)+'">'+w.replace(/&/g,'&amp;')+'</span></span>'}).join(' ');h.classList.add('tr');});
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.35});hs.forEach(function(h){io.observe(h)});}else hs.forEach(function(h){h.classList.add('in')});
if(!fine||reduce)return;
// cursor ring
var c=d.createElement('div');c.className='zg-cur';d.body.appendChild(c);var x=0,y=0,cx=0,cy=0,run=false;
function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';if(Math.abs(x-cx)+Math.abs(y-cy)>.3)requestAnimationFrame(loop);else run=false;}
d.addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;c.classList.add('on');c.classList.toggle('big',!!e.target.closest('a,button,[data-gallery],[data-object],.photo-slot'));if(!run){run=true;requestAnimationFrame(loop);}},{passive:true});
d.addEventListener('mouseleave',function(){c.classList.remove('on')});
// magnetic buttons
d.querySelectorAll('.button').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.3-2)+'px)';});b.addEventListener('mouseleave',function(){b.style.transform='';});});
})();

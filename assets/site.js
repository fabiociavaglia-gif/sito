(function(){
var b=document.querySelector('.burger'),m=document.querySelector('.menu');
if(b&&m)b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
document.querySelectorAll('.dd-b').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();var li=x.parentNode,o=li.classList.toggle('open');x.setAttribute('aria-expanded',o)})});
document.addEventListener('click',function(e){document.querySelectorAll('.dd.open').forEach(function(li){if(!li.contains(e.target)&&innerWidth>1360){li.classList.remove('open')}})});
var fr=[].slice.call(document.querySelectorAll('iframe.app'));
fr.forEach(function(f){f.addEventListener('load',function(){try{f.contentWindow.postMessage({cptReq:1},'*')}catch(e){}})});
function find(src){for(var i=0;i<fr.length;i++)if(fr[i].contentWindow===src)return fr[i];return null}
addEventListener('message',function(e){var d=e.data;if(!d||!d.cpt)return;var f=find(e.source);if(!f)return;
  if(typeof d.h==='number'&&!f.classList.contains('ov')){f.style.height=Math.max(80,d.h)+'px'}
  if(typeof d.ov==='boolean'){
    if(d.ov&&!f.classList.contains('ov')){f.dataset.y=scrollY;f.classList.add('ov');document.body.classList.add('noscroll')}
    else if(!d.ov&&f.classList.contains('ov')){f.classList.remove('ov');document.body.classList.remove('noscroll');scrollTo(0,+f.dataset.y||0)}
  }
});
})();
(function(){
document.querySelectorAll('.gal').forEach(function(g){var s=g.querySelector('.strip');function go(d){s.scrollBy({left:d*Math.max(260,s.clientWidth*0.8),behavior:'smooth'})}
g.querySelector('.gp').addEventListener('click',function(){go(-1)});g.querySelector('.gn').addEventListener('click',function(){go(1)});
s.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});s.tabIndex=0});
var lb=document.querySelector('.lb');if(!lb)return;var im=lb.querySelector('img'),last=null;
document.addEventListener('click',function(e){var b=e.target.closest('.gi');if(b){last=b;im.src=b.dataset.full;im.alt=b.querySelector('img').alt;lb.classList.add('on');lb.querySelector('.lb-x').focus();return}
if(lb.classList.contains('on')&&(e.target===lb||e.target.closest('.lb-x'))){lb.classList.remove('on');if(last)last.focus()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on')){lb.classList.remove('on');if(last)last.focus()}});
})();
(function(){
var vb=null,last=null;
function close(){if(!vb)return;vb.classList.remove('on');vb.querySelector('.in').innerHTML='';if(last)last.focus()}
document.addEventListener('click',function(e){var a=e.target.closest('[data-yt]');if(a){e.preventDefault();last=a;
 if(!vb){vb=document.createElement('div');vb.className='vbox';vb.setAttribute('role','dialog');vb.setAttribute('aria-modal','true');vb.setAttribute('aria-label','Video');vb.innerHTML='<button class="lb-x" aria-label="Chiudi il video">✕</button><div class="in"></div>';document.body.appendChild(vb);
  vb.addEventListener('click',function(ev){if(ev.target===vb||ev.target.closest('.lb-x'))close()})}
 vb.querySelector('.in').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
 vb.classList.add('on');vb.querySelector('.lb-x').focus()}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

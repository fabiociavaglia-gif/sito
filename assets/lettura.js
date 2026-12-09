/* Lettura facilitata: carattere ad alta leggibilità, testo più grande, più spazio tra righe e parole.
   Le scelte restano memorizzate nel browser. Vale anche dentro le attività interattive del sito.
   Inoltre l'esito di quiz e laboratori viene letto dai lettori di schermo (aria-live). */
(function(){
if(window.__pcLettura)return;window.__pcLettura=1;
var inFrame=false;try{inFrame=window.top!==window}catch(e){inFrame=true}
if(inFrame)return; /* la pagina principale gestisce anche i riquadri interni */
var KEY='pc_lettura',S={f:0,z:0,s:0};
try{var v=JSON.parse(localStorage.getItem(KEY)||'null');if(v)S={f:+v.f||0,z:+v.z||0,s:+v.s||0}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
var FONT='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap';
var CSS=
'html.pc-lf-font body,html.pc-lf-font body *:not(svg):not(svg *):not(code):not(pre):not(kbd){font-family:"Atkinson Hyperlegible",Verdana,Tahoma,sans-serif!important}'+
'html.pc-lf-sp body{letter-spacing:.035em!important;word-spacing:.12em!important}'+
'html.pc-lf-sp body :is(p,li,dd,dt,td,th,blockquote,figcaption,label,.it,.tx,.lead,.fb,.msg){line-height:1.85!important}'+
'html.pc-lf-sp body :is(h1,h2,h3,h4){line-height:1.3!important}'+
'html.pc-lf-sp body :is(p,li){margin-bottom:.6em}'+
'@media(min-width:560px) and (max-width:900px){.ord.ord,.mt.mt{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}'+
'@media(max-width:559px){.ord.ord>div:last-child{order:-1}}';
var LIVE='.fb,.fbk,.msg,#fb,#pyf,.score';
function mark(root){try{root.querySelectorAll(LIVE).forEach(function(el){if(!el.hasAttribute('aria-live')){el.setAttribute('aria-live','polite');el.setAttribute('role','status')}})}catch(e){}}
var docs=[];
function apply(doc){
  var h=doc.documentElement;if(!h)return;
  h.classList.toggle('pc-lf-font',!!S.f);h.classList.toggle('pc-lf-sp',!!S.s);
  if(S.f&&!doc.getElementById('pc-lf-font-link')&&doc.head){var l=doc.createElement('link');l.id='pc-lf-font-link';l.rel='stylesheet';l.href=FONT;doc.head.appendChild(l)}
}
function prep(doc){
  if(!doc||!doc.documentElement)return;
  if(docs.indexOf(doc)<0){docs.push(doc);
    var st=doc.createElement('style');st.id='pc-lf-css';st.textContent=CSS;(doc.head||doc.documentElement).appendChild(st);
    try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var n=ms[i].addedNodes;for(var j=0;j<n.length;j++){var x=n[j];if(x.nodeType!==1)continue;if(x.matches&&x.matches(LIVE))mark(x.parentNode||x);else mark(x);if(x.tagName==='IFRAME')hook(x);if(x.querySelectorAll)x.querySelectorAll('iframe').forEach(hook)}}}).observe(doc.documentElement,{childList:true,subtree:true})}catch(e){}
    doc.querySelectorAll('iframe').forEach(hook);
  }
  mark(doc);apply(doc);
}
function ttl(f){try{if(f.getAttribute('title'))return;var src=f.getAttribute('src')||'',yt=/youtube/.test(src),h1=yt&&f.ownerDocument.querySelector('h1'),t=h1?(h1.textContent||'').trim():'',e=f;for(var k=0;k<5&&e&&!t;k++){e=e.parentElement;var h=e&&e.querySelector('h2,h3,h4');if(h)t=(h.textContent||'').trim()}f.setAttribute('title',(yt?'Video':'Contenuto')+(t?': '+t.slice(0,80):yt?' della lezione':''))}catch(e){}}
function hook(f){ttl(f);if(f.__pcH)return;f.__pcH=1;f.addEventListener('load',function(){try{prep(f.contentDocument)}catch(e){}});try{if(f.contentDocument&&f.contentDocument.readyState!=='uninitialized')prep(f.contentDocument)}catch(e){}}
function all(){docs=docs.filter(function(d){try{return d.defaultView&&d.documentElement}catch(e){return false}});docs.forEach(apply);
  document.documentElement.style.zoom=S.z?(S.z===1?'1.15':'1.3'):'';upd()}
/* pulsante e pannello */
var UI='.pc-lf-btn{position:fixed;left:14px;bottom:14px;z-index:2147483000;width:52px;height:52px;border-radius:50%;border:2px solid #1a1d21;background:#ffd21f;color:#1a1d21;font:800 20px/1 Verdana,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)}'+
'.pc-lf-btn:focus-visible,.pc-lf-p button:focus-visible{outline:3px solid #1a5fd0;outline-offset:2px}'+
'.pc-lf-p{position:fixed;left:14px;bottom:76px;z-index:2147483000;width:min(320px,calc(100vw - 28px));background:#fff;color:#1a1d21;border:2px solid #1a1d21;border-radius:16px;padding:14px 16px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);font:16px/1.4 Verdana,Tahoma,sans-serif;letter-spacing:0;word-spacing:0;zoom:1}'+
'.pc-lf-p[hidden]{display:none}.pc-lf-p h2{font:700 17px/1.3 Verdana,sans-serif;margin:0 0 10px}'+
'.pc-lf-p .r{margin:10px 0 0}.pc-lf-p .r>span{display:block;font-weight:700;margin-bottom:6px}'+
'.pc-lf-p .g{display:flex;gap:6px;flex-wrap:wrap}'+
'.pc-lf-p button.o{min-height:44px;padding:8px 12px;border-radius:999px;border:2px solid #1a1d21;background:#fff;color:#1a1d21;font:700 15px/1 Verdana,sans-serif;cursor:pointer}'+
'.pc-lf-p button.o[aria-pressed=true]{background:#1a1d21;color:#fff}'+
'.pc-lf-p .x{position:absolute;top:8px;right:10px;border:0;background:none;font:700 22px/1 Verdana,sans-serif;cursor:pointer;color:#1a1d21;min-width:44px;min-height:44px}'+
'@media print{.pc-lf-btn,.pc-lf-p{display:none!important}}';
var btn,pan;
function opt(group,val,label){return '<button type="button" class="o" data-g="'+group+'" data-v="'+val+'" aria-pressed="false">'+label+'</button>'}
function build(){
  var st=document.createElement('style');st.textContent=UI;document.head.appendChild(st);
  btn=document.createElement('button');btn.type='button';btn.className='pc-lf-btn';btn.textContent='Aa';btn.setAttribute('aria-label','Lettura facilitata');btn.setAttribute('title','Lettura facilitata');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','pc-lf-p');
  pan=document.createElement('div');pan.className='pc-lf-p';pan.id='pc-lf-p';pan.hidden=true;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','Lettura facilitata');
  pan.innerHTML='<button type="button" class="x" aria-label="Chiudi">×</button><h2>Lettura facilitata</h2>'+
   '<div class="r"><span>Carattere</span><div class="g">'+opt('f',0,'Normale')+opt('f',1,'Alta leggibilità')+'</div></div>'+
   '<div class="r"><span>Grandezza del testo</span><div class="g">'+opt('z',0,'Normale')+opt('z',1,'Grande')+opt('z',2,'Molto grande')+'</div></div>'+
   '<div class="r"><span>Spazio tra righe e parole</span><div class="g">'+opt('s',0,'Normale')+opt('s',1,'Ampio')+'</div></div>'+
   '<div class="r"><button type="button" class="o" data-g="reset">Torna come prima</button></div>';
  document.body.appendChild(pan);document.body.appendChild(btn);
  btn.addEventListener('click',function(){toggle(pan.hidden)});
  pan.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('x')){toggle(false);btn.focus();return}
    var g=b.getAttribute('data-g');if(g==='reset'){S={f:0,z:0,s:0}}else{S[g]=+b.getAttribute('data-v')}
    save();all()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pan.hidden){toggle(false);btn.focus()}});
}
function toggle(o){pan.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false');if(o){var f=pan.querySelector('button.o[aria-pressed=true]')||pan.querySelector('button.o');f&&f.focus()}}
function upd(){if(!pan)return;pan.querySelectorAll('button.o[data-v]').forEach(function(b){b.setAttribute('aria-pressed',String(S[b.getAttribute('data-g')]===+b.getAttribute('data-v')))})}
function start(){build();prep(document);all();setInterval(function(){document.querySelectorAll('iframe').forEach(hook)},1500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Contatore visite anonimo (GoatCounter): niente cookie, nessun dato personale; solo nella finestra principale */
(function(){try{if(window.top!==window||window.__gc||/^(localhost|127\.)/.test(location.hostname))return;window.__gc=1;var s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';s.setAttribute('data-goatcounter','https://profciavaglia.goatcounter.com/count');document.head.appendChild(s)}catch(e){}})();

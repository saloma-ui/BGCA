(function(){
  function initVida(){
    document.querySelectorAll('[data-bgca-presentacio]').forEach(initPresentacio);
  }
  function initPresentacio(el){
    if(el.dataset.ready)return;
    if(!el.querySelector('.vida-slide') || !el.querySelector('[data-vida=prev]') || !el.querySelector('[data-vida=next]') || !el.querySelector('[data-vida=count]') || !el.querySelector('[data-vida=full]') || !el.querySelector('.vida-dots'))return;
    el.dataset.ready='1';
    const slides=Array.from(el.querySelectorAll('.vida-slide'));
    const prev=el.querySelector('[data-vida=prev]'),next=el.querySelector('[data-vida=next]'),count=el.querySelector('[data-vida=count]'),full=el.querySelector('[data-vida=full]'),dots=el.querySelector('.vida-dots');
    let i=0, startX=null;
    const buttons=slides.map((_,n)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Diapositiva '+(n+1));b.addEventListener('click',()=>show(n));dots.appendChild(b);return b;});
    function show(n){i=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,j)=>s.hidden=j!==i);buttons.forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));count.textContent=(i+1)+' / '+slides.length;prev.disabled=i===0;next.disabled=i===slides.length-1;}
    prev.addEventListener('click',()=>show(i-1));next.addEventListener('click',()=>show(i+1));
    if(!el.requestFullscreen)full.hidden=true;
    full.addEventListener('click',()=>{if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>{});}});
    el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(i+(e.key==='ArrowRight'?1:-1));}else if(e.key==='Home'||e.key==='End'){e.preventDefault();show(e.key==='Home'?0:slides.length-1);}});
    el.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;},{passive:true});
    el.addEventListener('touchend',e=>{if(startX===null)return;const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>50)show(i+(d<0?1:-1));startX=null;},{passive:true});
    show(0);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initVida);else initVida();
  if(typeof document$!=='undefined')document$.subscribe(initVida);
})();

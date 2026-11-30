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
    let i=0, step=0, startX=null;
    const reveals=slides.map(slide=>Array.from(slide.querySelectorAll('[data-reveal]')).map(node=>({node,order:Number(node.getAttribute('data-reveal'))})).filter(item=>Number.isSafeInteger(item.order)&&item.order>0));
    const orders=reveals.map(items=>Array.from(new Set(items.map(item=>item.order))).sort((a,b)=>a-b));
    const hasReveals=orders.some(list=>list.length>0);
    const buttons=slides.map((_,n)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Diapositiva '+(n+1));b.addEventListener('click',()=>show(n));dots.appendChild(b);return b;});
    function render(){
      slides.forEach((s,j)=>s.hidden=j!==i);
      buttons.forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));
      reveals.forEach((items,j)=>items.forEach(({node,order})=>{
        const visible=j===i && orders[j].indexOf(order)<step;
        node.classList.toggle('vida-reveal-hidden',!visible);
        node.toggleAttribute('inert',!visible);
        if(visible)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden','true');
      }));
      const total=orders[i].length;
      count.textContent=(i+1)+' / '+slides.length+(total?' · pas '+step+' / '+total:'');
      prev.disabled=i===0&&step===0;
      next.disabled=i===slides.length-1&&step===total;
      if(hasReveals)next.textContent=step<total?'Revelar ›':'Següent ›';
    }
    function show(n,final=false){
      i=Math.max(0,Math.min(slides.length-1,n));
      step=final?orders[i].length:0;
      render();
    }
    function advance(){
      if(step<orders[i].length){step++;render();}
      else if(i<slides.length-1)show(i+1);
    }
    function back(){
      if(step>0){step--;render();}
      else if(i>0)show(i-1,true);
    }
    prev.addEventListener('click',back);next.addEventListener('click',advance);
    if(!el.requestFullscreen)full.hidden=true;
    full.addEventListener('click',()=>{if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen().catch(()=>{});}});
    el.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();(e.key==='ArrowRight'?advance:back)();}else if(e.key==='Home'||e.key==='End'){e.preventDefault();show(e.key==='Home'?0:slides.length-1);}});
    el.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;},{passive:true});
    el.addEventListener('touchend',e=>{if(startX===null)return;const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>50)(d<0?advance:back)();startX=null;},{passive:true});
    show(0);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initVida);else initVida();
  if(typeof document$!=='undefined')document$.subscribe(initVida);
})();

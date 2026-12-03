(function(){
function init(root){
 if(root.dataset.visorReady)return;
 const stage=root.querySelector('.bgca-visor-stage'),img=stage.querySelector('img'),label=root.querySelector('[data-visor-count]');
 const controls=Object.fromEntries(Array.from(root.querySelectorAll('button[data-visor]')).map(b=>[b.dataset.visor,b]));
 root.dataset.visorReady='1';
 let w=0,h=0,base=1,z=1,x=0,y=0;
 const pointers=new Map();
 const hotspots=Array.from(stage.querySelectorAll('[data-visor-hotspot]'));
 const videos=Array.from(stage.querySelectorAll('[data-visor-video]'));
 const panel=root.querySelector('.bgca-visor-info');
 let activeHotspot=null;
 function stopVideo(){panel?.querySelectorAll('iframe[data-visor-player]').forEach(frame=>frame.remove());}
 function closeInfo(){if(panel){stopVideo();panel.hidden=true;activeHotspot?.focus({preventScroll:true});activeHotspot=null;}}
 videos.forEach(b=>b.addEventListener('click',()=>{
   if(!panel)return;
   stopVideo();activeHotspot=b;
   panel.querySelectorAll('[data-visor-entry]').forEach(entry=>entry.hidden=true);
   const entry=Array.from(panel.querySelectorAll('[data-visor-entry]')).find(e=>e.dataset.visorEntry===b.dataset.visorVideo);
   if(!entry)return;
   const id=entry.dataset.youtubeId;
   if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
   const frame=document.createElement('iframe');
   frame.dataset.visorPlayer='1';
   frame.src='https://www.youtube-nocookie.com/embed/'+id+'?playsinline=1&rel=0';
   frame.title='Vídeo complementari de YouTube';
   frame.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
   frame.allowFullscreen=true;
   frame.referrerPolicy='strict-origin-when-cross-origin';
   entry.querySelector('.bgca-visor-video-frame').appendChild(frame);
   entry.hidden=false;panel.hidden=false;panel.scrollTop=0;panel.querySelector('[data-visor-close]').focus({preventScroll:true});
 }));
 hotspots.forEach(b=>b.addEventListener('click',()=>{if(!panel)return;stopVideo();activeHotspot=b;panel.querySelectorAll('[data-visor-entry]').forEach(entry=>entry.hidden=entry.dataset.visorEntry!==b.dataset.visorHotspot);panel.hidden=false;panel.scrollTop=0;panel.querySelector('[data-visor-close]').focus({preventScroll:true});}));
 if(panel){panel.querySelector('[data-visor-close]').addEventListener('click',closeInfo);panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();closeInfo();}});}

 // Marge virtual en píxels de pantalla: no altera les dimensions ni les coordenades de l’SVG.
 function clamp(){const W=stage.clientWidth,H=stage.clientHeight,iw=w*z,ih=h*z;
 const mx=Math.min(W*.25,480),my=Math.min(H*.25,240);
 const cx=(W-iw)/2,cy=(H-ih)/2;
 const minX=iw<=W?cx-mx:W-iw-mx,maxX=iw<=W?cx+mx:mx;
 const minY=ih<=H?cy-my:H-ih-my,maxY=ih<=H?cy+my:my;
 x=Math.min(maxX,Math.max(minX,x));y=Math.min(maxY,Math.max(minY,y));}
 function render(){if(!w||!h)return;clamp();img.style.width=w+'px';img.style.height=h+'px';img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';hotspots.forEach(b=>{const [l,t,bw,bh]=b.dataset.bounds.split(',').map(Number);Object.assign(b.style,{left:(x+l*w*z)+'px',top:(y+t*h*z)+'px',width:(bw*w*z)+'px',height:(bh*h*z)+'px'});});videos.forEach(b=>{const [l,t,bw,bh]=b.dataset.bounds.split(',').map(Number);Object.assign(b.style,{left:(b.dataset.visorSide==='left'?x+l*w*z-56:x+(l+bw)*w*z+30)+'px',top:(y+(t+bh/2)*h*z-10)+'px'});});label.textContent=Math.round(z/base*100)+' %';if(controls.in)controls.in.disabled=z>=base*16;if(controls.out)controls.out.disabled=z<=base;}
 function fit(){if(!img.naturalWidth||!img.naturalHeight||!stage.clientWidth||!stage.clientHeight)return;w=img.naturalWidth;h=img.naturalHeight;base=Math.min(stage.clientWidth/w,stage.clientHeight/h);z=base;x=(stage.clientWidth-w*z)/2;y=(stage.clientHeight-h*z)/2;render();}
 function zoom(f,px=stage.clientWidth/2,py=stage.clientHeight/2){if(!w)return;const next=Math.max(base,Math.min(base*16,z*f));x=px-(px-x)*next/z;y=py-(py-y)*next/z;z=next;render();}
 if(controls.in)controls.in.onclick=()=>zoom(1.35);if(controls.out)controls.out.onclick=()=>zoom(1/1.35);controls.fit.onclick=fit;
 controls.full.hidden=!root.requestFullscreen;controls.full.onclick=()=>{if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});else root.requestFullscreen().catch(()=>{});};
 document.addEventListener('fullscreenchange',()=>{const active=document.fullscreenElement===root;controls.full.setAttribute('aria-label',active?'Sortir de pantalla completa':'Pantalla completa');controls.full.title=active?'Sortir de pantalla completa':'Pantalla completa';});
 stage.addEventListener('wheel',e=>{e.preventDefault();const r=stage.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top);},{passive:false});
 stage.addEventListener('pointerdown',e=>{if(e.target.closest('[data-visor-hotspot],[data-visor-video]')||e.pointerType==='mouse'&&e.button!==0)return;stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});});
 stage.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId),other=Array.from(pointers.entries()).find(([id])=>id!==e.pointerId)?.[1];pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(other){const a=Math.hypot(old.x-other.x,old.y-other.y),b=Math.hypot(e.clientX-other.x,e.clientY-other.y),r=stage.getBoundingClientRect();x+=(e.clientX-old.x)/2;y+=(e.clientY-old.y)/2;if(a>0&&b>0)zoom(b/a,(e.clientX+other.x)/2-r.left,(e.clientY+other.y)/2-r.top);}
 else{x+=e.clientX-old.x;y+=e.clientY-old.y;render();}});
 ['pointerup','pointercancel','lostpointercapture'].forEach(k=>stage.addEventListener(k,e=>pointers.delete(e.pointerId)));
 stage.addEventListener('keydown',e=>{const actions={'+':()=>zoom(1.35),'=':()=>zoom(1.35),'-':()=>zoom(1/1.35),'0':fit,ArrowLeft:()=>{x+=60;render()},ArrowRight:()=>{x-=60;render()},ArrowUp:()=>{y+=60;render()},ArrowDown:()=>{y-=60;render()}};if(actions[e.key]){e.preventDefault();actions[e.key]();}});
 img.addEventListener('load',fit);img.addEventListener('error',()=>{label.textContent='No s’ha pogut carregar la figura';});if(img.complete)fit();
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(stage);else window.addEventListener('resize',fit);
}
function start(){document.querySelectorAll('[data-bgca-visor]').forEach(init);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
if(typeof document$!=='undefined')document$.subscribe(start);
})();

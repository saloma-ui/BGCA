---
hide:
  - toc
---

# El temps geològic

Prova de revelació progressiva del diagrama circular original del professor. Les datacions i les anotacions es conserven tal com apareixen al dibuix; encara no s'han revisat científicament.

<div id="temps-geologic-carrega">
  <p id="temps-geologic-estat" role="status">Si el dibuix no apareix, selecciona el fitxer SVG original del cercle.</p>
  <label for="temps-geologic-fitxer">Carrega el vectorial original:</label>
  <input type="file" id="temps-geologic-fitxer" accept=".svg,image/svg+xml">
</div>

<div class="vida-presentacio" id="temps-geologic-presentacio" data-bgca-presentacio tabindex="0" role="region" aria-label="El temps geològic: revelació progressiva del cercle">
  <section class="vida-slide">
    <div style="background:white;border-radius:4px;padding:4px">
      <svg id="temps-geologic-cercle" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 1059" role="img" aria-label="Diagrama circular del temps geològic amb anotacions que es revelen per regions" style="display:block;width:100%;height:auto;max-height:76vh;margin:auto">
        <defs>
          <clipPath id="tg-base"><circle cx="607" cy="605" r="288"/></clipPath>
          <clipPath id="tg-inicial"><polygon points="607,605 566,210 1100,210 1100,810 760,810"/></clipPath>
          <clipPath id="tg-inferior"><polygon points="607,605 760,810 1100,810 1100,1059 350,1059 350,820"/></clipPath>
          <clipPath id="tg-esquerra"><polygon points="607,605 350,820 0,820 0,125 190,125 390,320"/></clipPath>
        </defs>
        <rect width="1100" height="1059" fill="white"/>
        <g clip-path="url(#tg-base)"><image class="tg-font" href="figures/historia-terra.svg" width="1100" height="1059"/></g>
        <g clip-path="url(#tg-inicial)" data-reveal="1" class="vida-reveal-hidden"><image class="tg-font" href="figures/historia-terra.svg" width="1100" height="1059"/></g>
        <g clip-path="url(#tg-inferior)" data-reveal="2" class="vida-reveal-hidden"><image class="tg-font" href="figures/historia-terra.svg" width="1100" height="1059"/></g>
        <g clip-path="url(#tg-esquerra)" data-reveal="3" class="vida-reveal-hidden"><image class="tg-font" href="figures/historia-terra.svg" width="1100" height="1059"/></g>
        <g data-reveal="4" class="vida-reveal-hidden"><image class="tg-font" href="figures/historia-terra.svg" width="1100" height="1059"/></g>
      </svg>
    </div>
    <p class="vida-frase">Com es distribueixen els principals esdeveniments al llarg de la història de la Terra?</p>
  </section>
  <div class="vida-controls">
    <button type="button" data-vida="prev" aria-label="Pas anterior">‹ Anterior</button>
    <span data-vida="count" aria-live="polite">1 / 1</span>
    <button type="button" data-vida="next" aria-label="Pas següent">Revelar ›</button>
    <button type="button" data-vida="full" aria-label="Pantalla completa">⛶</button>
  </div>
  <div class="vida-dots" aria-label="Tria una diapositiva"></div>
</div>

<link rel="stylesheet" href="../../../presentacions.css">

<script src="../../../presentacions.js"></script>

<script>
(function(){
  const input=document.getElementById('temps-geologic-fitxer');
  const status=document.getElementById('temps-geologic-estat');
  const svg=document.getElementById('temps-geologic-cercle');
  if(!input||!status||!svg)return;
  let url=null;
  function setSource(source){
    svg.querySelectorAll('.tg-font').forEach(image=>image.setAttribute('href',source));
  }
  input.addEventListener('change',()=>{
    const file=input.files[0];
    if(!file)return;
    if(!/\.svg$/i.test(file.name)){status.textContent='Selecciona un fitxer SVG.';return;}
    const next=URL.createObjectURL(file);
    const probe=new Image();
    probe.onload=()=>{
      if(url)URL.revokeObjectURL(url);
      url=next;
      setSource(url);
      status.textContent='Vectorial carregat. Prem Revelar per iniciar la seqüència.';
    };
    probe.onerror=()=>{URL.revokeObjectURL(next);status.textContent='No s’ha pogut obrir el vectorial.';};
    probe.src=next;
  });
  const probe=new Image();
  probe.onload=()=>{if(!url)status.textContent='Dibuix del repositori carregat.';};
  probe.src='figures/historia-terra.svg';
})();
</script>

## Objectiu de la prova

La figura es manté fixa. Primer apareix el cercle i, amb quatre pulsacions, es mostren successivament regions del dibuix i finalment la composició completa. És una prova de retalls espacials, no una separació definitiva de les anotacions individuals. El fitxer seleccionat localment no s'envia al servidor.

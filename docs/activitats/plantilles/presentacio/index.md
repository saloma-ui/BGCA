---
hide:
  - toc
search:
  exclude: true
---

# Plantilla · Presentació interactiva BGCA

<!--
Copia aquest index.md a docs/activitats/udX/nom_presentacio/.
Conserva les classes CSS i els atributs data-bgca-presentacio i data-vida.
Canvia el títol, l'aria-label i els continguts. Duplica o elimina seccions completes.
Només la primera secció ha de quedar sense hidden.
Substitueix les imatges de demostració per figures/nom.webp i actualitza els textos alternatius.
Les rutes als fitxers compartits funcionen a aquesta profunditat (tres directoris sota docs).
Si canvies de profunditat, ajusta les rutes relatives.
El motor calcula el nombre de diapositives automàticament.
-->

<div class="vida-presentacio" id="bgca-presentacio-plantilla" data-bgca-presentacio tabindex="0" role="region" aria-label="Presentació de demostració BGCA">
  <!-- 01 · Imatge completa -->
  <section class="vida-slide vida-visual">
    <div class="vida-escena">
      <img src="../../ud3/introduccio/figures/01.webp" alt="Il·lustració de la Terra primitiva">
    </div>
  </section>
  <!-- 02 · Imatge i afirmació -->
  <section class="vida-slide vida-visual" hidden>
    <div class="vida-escena">
      <img src="../../ud3/introduccio/figures/02.webp" alt="Il·lustració del món microbià">
      <div class="vida-superposicio">
        <p class="vida-frase">Durant gran part de la història, la vida va ser microbiana.</p>
      </div>
    </div>
  </section>
  <!-- 03 · Imatge, afirmació i pregunta -->
  <section class="vida-slide vida-visual" hidden>
    <div class="vida-escena">
      <img src="../../ud3/introduccio/figures/03.webp" alt="Il·lustració d’organismes marins del Cambrià">
      <div class="vida-superposicio">
        <p class="vida-frase">La vida ha experimentat grans transformacions.</p>
        <p class="vida-pregunta">Quins canvis poden fer possible l’aparició de formes de vida noves?</p>
      </div>
    </div>
  </section>
  <!-- 04 · Text i idea destacada -->
  <section class="vida-slide vida-final" hidden>
    <p class="vida-etiqueta">Síntesi</p>
    <p class="vida-frase">Una idea central</p>
    <p>Escriu una explicació breu, amb una sola idea principal.</p>
    <p><strong>Destaca la conclusió o l'interrogant que vols que recordin.</strong></p>
  </section>
  <!-- 05 · Debat -->
  <section class="vida-slide vida-final vida-debat" hidden>
    <p class="vida-etiqueta">Conversa científica</p>
    <p class="vida-frase">En parlam</p>
    <ol>
      <li>Què observam?</li>
      <li>Quina explicació podem proposar?</li>
      <li>Quina evidència necessitaríem per contrastar-la?</li>
    </ol>
    <p><strong>Què encara no sabem?</strong></p>
  </section>
  <!-- 06 · Lectura: substitueix els href i les dades bibliogràfiques -->
  <section class="vida-slide vida-final vida-lectura" hidden>
    <p class="vida-etiqueta">Lectura individual · 10 minuts</p>
    <p class="vida-frase">Una bola de neu anomenada Terra</p>
    <p>Javier Sampedro · <em>El País</em> · 21/09/2024</p>
    <p>Identifica la pregunta científica i l'explicació que proposa l'autor.</p>
    <p><a class="vida-pdf" href="https://drive.google.com/file/d/1ezf1lLZdZy_ed1jn_NunYnFkvhPx_IZ8/view?usp=sharing" target="_blank" rel="noopener noreferrer">Llegir el PDF en català ↗</a></p>
    <p><a href="https://elpais.com/opinion/2024-09-21/una-bola-de-nieve-llamada-tierra.html" target="_blank" rel="noopener noreferrer">Consultar la font original ↗</a></p>
  </section>
  <!-- 07 · Evidència visual: gràfic, mapa, esquema o taula com a figura -->
  <section class="vida-slide vida-visual" hidden>
    <div class="vida-escena">
      <img src="../../ud3/introduccio/figures/05.webp" alt="Representació artística de l’arbre de la vida">
    </div>
  </section>
  <!-- 08 · Repte individual -->
  <section class="vida-slide vida-final vida-investigacio" hidden>
    <p class="vida-etiqueta">Investigació</p>
    <p class="vida-frase">Les primeres empremtes de vida</p>
    <p class="vida-repte">Com podem saber que hi havia vida fa milers de milions d’anys?</p>
  </section>
  <!-- 09 · Revelació progressiva: els elements del mateix número apareixen junts -->
  <section class="vida-slide vida-final" hidden>
    <p class="vida-etiqueta">Interpretació d’evidències · cas hipotètic</p>
    <p class="vida-frase">Una coincidència és una causa?</p>
    <p>En un registre fòssil observam una disminució brusca de la diversitat.</p>
    <p data-reveal="1" class="vida-reveal-hidden">Quines explicacions podríem proposar?</p>
    <p data-reveal="2" class="vida-reveal-hidden">Nova informació: al mateix interval hi ha evidències de vulcanisme.</p>
    <p data-reveal="3" class="vida-reveal-hidden"><strong>Quines dades addicionals necessitaríem per defensar una relació causal?</strong></p>
  </section>
  <!-- Controls compartits: conserva aquest bloc -->
  <div class="vida-controls">
    <button type="button" data-vida="prev" aria-label="Diapositiva anterior">‹ Anterior</button>
    <span data-vida="count" aria-live="polite">1 / 9</span>
    <button type="button" data-vida="next" aria-label="Diapositiva següent">Següent ›</button>
    <button type="button" data-vida="full" aria-label="Pantalla completa">⛶</button>
  </div>
  <div class="vida-dots" aria-label="Tria una diapositiva"></div>
</div>

<link rel="stylesheet" href="../../../presentacions.css">

<script src="../../../presentacions.js"></script>

## Com reutilitzar aquesta plantilla

Copia el fitxer font a una carpeta nova dins una unitat, per exemple `docs/activitats/ud4/nom_presentacio/index.md`. Edita els continguts de les seccions, conserva els controls i els dos enllaços als fitxers compartits. Desa les figures pròpies a la subcarpeta `figures/` i usa rutes relatives.

Les imatges i la lectura d'aquesta demostració provenen de la introducció UD03. La setena diapositiva mostra una figura narrativa, no un gràfic científic: substitueix-la per una evidència real quan pertoqui. La novena diapositiva demostra la revelació progressiva amb un cas hipotètic. Empra data-reveal amb enters positius; els elements amb el mateix número apareixen junts. Les notes de professor i l'ampliació de figures encara no formen part del motor compartit.

<small>Plantilla de demostració. No és una activitat nova de la UD03.</small>

# Protocol de presentacions interactives BGCA

**Versió:** 1.1 · 30/11/2026  
**Àmbit:** Biologia, Geologia i Ciències Ambientals · 1r de Batxillerat  
**Estat:** convenció operativa del projecte, basada en el prototip UD03 validat a l'aula de proves. La plantilla de demostració encara requereix validació visual al navegador.

## 1. Finalitat i elecció del format

La presentació interactiva és un recurs web per conduir una sessió presencial i regular el ritme de la conversa científica. No és una còpia abreujada del material guia ni una activitat escrita convertida automàticament en diapositives.

S'emprarà quan la seqüenciació visual aporti un benefici pedagògic: introduir una unitat, activar idees prèvies, plantejar un interrogant, mostrar evidències en ordre, contrastar interpretacions, conduir un debat, presentar investigacions o fer una síntesi col·lectiva.

Es mantendrà el format vertical per a materials de consulta autònoma, activitats que requereixen comparar dades simultàniament, lectures llargues i tasques que demanen tornar sovint a informació anterior. Es poden combinar formats dins una mateixa sessió.

Els criteris d'avaluació orienten la planificació curricular; no cal convertir cada diapositiva en una evidència qualificable. Si una presentació forma part d'una prova d'avaluació, s'aplica també el protocol d'auditoria de proves corresponent.

## 2. Disseny pedagògic

Abans de programar, determinar:

- Finalitat, aprenentatges treballats, coneixements previs i paper del professor i de l'alumnat.
- Seqüència d'idees, preguntes, evidències i moments de participació.
- Temps disponible, incloent-hi lectura, observació, raonament, debat i transicions.
- Si hi ha un producte o lliurament, especificar-lo; no introduir-lo per defecte.

Cada diapositiva tendrà una funció clara. Evitar repetir preguntes que mobilitzin el mateix raonament i anticipar les respostes a investigacions posteriors. Les preguntes introductòries són invitacions a formular hipòtesis, no un examen de coneixements encara no treballats. La durada és orientativa i s'ajustarà al ritme real de l'aula.

Per a lectures i investigacions, diferenciar el problema científic, l'explicació proposada, les evidències i les incerteses. Presentar una investigació per diapositiva quan cadascuna sigui una opció que l'alumnat hagi de considerar individualment.

## 3. Tipus de diapositives

| Tipus | Classes i elements | Ús |
|---|---|---|
| Imatge completa | vida-slide vida-visual; vida-escena | Observació |
| Imatge i afirmació | anterior + vida-superposicio i vida-frase | Idea evocadora |
| Imatge, afirmació i pregunta | anterior + vida-pregunta | Activar curiositat |
| Text i idea destacada | vida-slide vida-final; vida-frase; p amb strong | Explicació o síntesi |
| Debat | vida-slide vida-final vida-debat; ol i li | Conversa guiada |
| Lectura | vida-slide vida-final vida-lectura; vida-pdf | Documents i fonts |
| Evidència visual | vida-slide vida-visual; vida-escena | Gràfic, mapa, esquema o taula com a imatge |
| Repte individual | vida-slide vida-final vida-investigacio; vida-repte | Investigació o problema |

La plantilla mostra aquests vuit usos i un novè exemple de revelació progressiva. La diapositiva d'evidència de la demostració conté una il·lustració narrativa provisional: en una activitat real cal substituir-la per una evidència pertinent. El catàleg de temes (vida-cataleg i vida-temes) té suport CSS heretat, però no és el format preferent per presentar investigacions individuals.

Es poden duplicar, eliminar i reordenar blocs. No hi ha un nombre obligatori de diapositives ni una seqüència única.

## 4. Identitat visual i llegibilitat

- Proporció panoràmica preferent 16:9. No retallar informació científica per forçar aquesta proporció.
- Estètica editorial austera: fons textual crema, verds apagats, contrast elevat, jerarquia tipogràfica clara i espai en blanc.
- Diapositives visuals: imatge protagonista; afirmació blanca i pregunta crema en requadre fosc semitransparent, preferentment a la part inferior. En mòbil, el text pot passar davall la imatge.
- Diapositives textuals: alineació a l'esquerra, títol gran, preguntes numerades quan pertoqui i idea central destacada. Evitar concentrar text petit al centre d'una pantalla gran.
- Una afirmació i una pregunta breus, preferentment no més de dues línies cadascuna en projecció. És una orientació, no un límit rígid.
- Imatges narratives: preferir una línia gràfica coherent, naturalista o editorial, sense hiperrealisme artificial ni text incrustat. El tipus d'il·lustració dependrà de la finalitat; una figura científica necessita precisió abans que estètica.
- Les figures han de ser científicament rigoroses, amb text alternatiu descriptiu i procedència documentada. Distingir una recreació artística generada amb IA d'una fotografia, evidència, reconstrucció documentada o cladograma científic.
- Optimitzar imatges per al web, preferentment WebP quan sigui adequat. Conservar la resolució necessària per llegir dades i llegendes.
- Comprovar el contrast i la llegibilitat des del fons de l'aula. Si el text no hi cap, dividir la diapositiva abans de reduir la tipografia.

## 5. Arquitectura tècnica

El sistema és HTML, CSS i JavaScript propis integrats en Markdown, Material for MkDocs i GitHub Pages. No necessita una plataforma externa de presentacions.

Fitxers de referència:

- [Estils compartits](docs/presentacions.css)
- [Motor compartit](docs/presentacions.js)
- [Plantilla reutilitzable](docs/activitats/plantilles/presentacio/index.md)
- [Prototip operatiu UD03](docs/activitats/ud3/introduccio/index.md)
- [Còpia de proves UD03](docs/activitats/ud3/introduccio_proves/index.md)

Estructura recomanada:

```text
docs/
  presentacions.css
  presentacions.js
  activitats/
    udX/
      nom_presentacio/
        index.md
        figures/
```

Els noms nous de carpetes i figures seran en minúscules, sense espais ni accents, amb noms descriptius. No reanomenar recursos existents sense comprovar-ne les referències.

Cada presentació carrega els fitxers compartits explícitament; no estan incorporats globalment a mkdocs.yml. Per a un index.md situat a tres directoris sota docs, les rutes són:

```html
<link rel="stylesheet" href="../../../presentacions.css">
<script src="../../../presentacions.js"></script>
```

Si canvia la profunditat o l'estructura d'URL del web, cal revisar les rutes. Els fitxers de figures pròpies es referencien amb figures/nom.webp (o l'extensió corresponent).

### Contracte del motor

- Contenidor amb classe vida-presentacio, atribut data-bgca-presentacio, tabindex="0", role="region" i aria-label descriptiu. Si s'utilitza id, ha de ser únic dins la pàgina.
- Cada diapositiva és una secció amb classe vida-slide, més les classes que pertoquin. La primera no té hidden; les altres sí.
- Conservar el bloc de controls de la plantilla: data-vida="prev", "next", "count", "full" i contenidor vida-dots. El motor necessita tots aquests elements.
- El motor inicialitza els contenidors que duen data-bgca-presentacio, genera els punts de navegació i calcula el recompte. Actualitzar també el recompte inicial del codi per coherència abans de la inicialització.
- No duplicar ni reprogramar el CSS o el JavaScript dins cada index.md. Aplicar els dos nivells d'intervenció de l'apartat 10.

## 6. Funcions disponibles i límits

Implementades en el motor actual: avançament manual, anterior/següent, límits de primera i darrera diapositiva, punts d'accés directe, recompte automàtic, fletxes del teclat quan el focus és dins la presentació, Home/End, gest horitzontal tàctil i pantalla completa si el navegador ho permet.

La pantalla completa depèn de les capacitats i permisos del navegador. No s'ha de prometre compatibilitat universal. El gest tàctil s'ha de provar en dispositiu real. Si el motor no s'inicialitza, les diapositives amb hidden no es mostraran; no existeix encara una alternativa completa sense JavaScript.

Revelació progressiva implementada en el motor v1.1, amb proves de lògica automatitzades; validació visual i funcional al navegador pendent. Afegir data-reveal amb enters positius als elements que s'han de revelar. Els elements amb el mateix número apareixen junts; els números no consecutius són admesos. Afegir la classe vida-reveal-hidden al contingut inicialment ocult per evitar que aparegui abans de la inicialització. Es reserva l'espai dels elements ocults. Següent revela el grup següent; quan tots són visibles, avança de diapositiva. Anterior desfà el darrer grup; des del pas inicial torna a la diapositiva anterior amb tots els grups visibles. L'accés directe, Home i End obren la diapositiva en estat inicial. Les diapositives sense data-reveal conserven la navegació habitual. El comptador indica el pas quan correspon. No emprar atributs data-reveal amb valors no vàlids ni niar elements amb passos diferents.

Pendents, no implementades en aquesta versió: notes del professor, ampliació específica de figures i enllaç directe a una diapositiva concreta. No presentar-les com a funcions disponibles fins que s'hagin desenvolupat i validat.

## 7. Flux de creació i publicació

1. Fixar la intenció pedagògica i el temps disponible.
2. Dissenyar la seqüència de diapositives i redactar els textos.
3. Seleccionar o generar les figures; revisar-les científicament i visualment en el context de la diapositiva.
4. Copiar la plantilla a la carpeta de la nova presentació. Substituir títol, aria-label, exemples, imatges, textos alternatius i enllaços; eliminar les instruccions de demostració i el search.exclude si es vol indexar la pàgina.
5. Conservar el contracte del motor i comprovar les rutes. No incloure material de demostració accidentalment.
6. Fer l'auditoria pedagògica, tècnica i visual de l'apartat 8; corregir i tornar a comprovar.
7. Publicar la pàgina i enllaçar-la des de l'índex de la unitat quan estigui validada. Comprovar el desplegament, no només l'existència del commit.
8. Registrar les incidències detectades a l'aula i incorporar-les a futures revisions.

## 8. Llista de validació obligatòria

### Pedagògica i científica

- [ ] La seqüència respon a la finalitat i als aprenentatges previstos.
- [ ] Les preguntes són pertinents i adequades als coneixements previs.
- [ ] Les evidències i les interpretacions estan diferenciades; no hi ha errors científics ni redundàncies injustificades.
- [ ] El temps real inclou lectura, debat i participació; hi ha marge per ajustar el ritme.
- [ ] Les imatges i fonts aporten valor, tenen crèdit i es poden usar en el context de publicació.

### Tècnica i visual

- [ ] Totes les diapositives, en ordre, amb el recompte correcte.
- [ ] Figures i enllaços accessibles; textos alternatius i títols adequats.
- [ ] Cap contingut tallat, superposició inadequada ni text massa petit; revisar també la diapositiva més densa.
- [ ] Botons, punts, fletxes del teclat, Home/End i gestos tàctils.
- [ ] Entrada i sortida de pantalla completa; contrast i llegibilitat en projecció.
- [ ] Revisió en navegador d'escriptori i pantalla mòbil, quan sigui possible.
- [ ] Cap regressió en les presentacions operatives si s'ha modificat el sistema compartit.
- [ ] Web desplegat verificat i incidències pendents registrades.

Una comprovació del codi o dels fitxers del repositori no substitueix la validació visual i funcional al navegador. Distingir els resultats comprovats dels pendents.

## 9. Fonts, autoria i accés a lectures

Identificar autoria, publicació, data i font original. Si hi ha un document complementari, diferenciar clarament l'enllaç de lectura i el de crèdit. Els enllaços externs s'obren en una pestanya nova amb target="_blank" i rel="noopener noreferrer".

No publicar còpies íntegres d'articles protegits en un repositori públic sense autorització o cobertura legal. Quan correspongui, emprar una còpia facilitada en un entorn educatiu d'accés restringit i conservar l'enllaç original. Verificar els permisos d'accés de l'alumnat; acreditar l'autoria no substitueix els drets de reproducció.

## 10. Manteniment, proves i reversibilitat

Les presentacions de producció comparteixen CSS i JavaScript. Per tant, editar directament aquests fitxers afecta potencialment totes les presentacions que els carreguen, inclosa la còpia de proves UD03. Una carpeta de proves per si sola no aïlla els canvis al motor.

Les ampliacions petites, opcionals i retrocompatibles es poden aplicar directament a la branca principal després de registrar la versió estable i executar comprovacions prèvies; després cal verificar el desplegament i poder revertir el canvi. Els canvis estructurals o redissenys generals requereixen l'entorn aïllat següent:

1. Crear una branca de proves o una còpia amb fitxers CSS i JS experimentals separats; no canviar les referències de producció.
2. Conservar els originals i registrar la revisió de partida.
3. Provar els canvis amb la plantilla i amb presentacions representatives; comparar contingut, aspecte i funcionalitat.
4. Validar explícitament els resultats abans d'integrar els canvis. Comprovar les presentacions operatives després de publicar.
5. Si hi ha una regressió, restaurar la revisió anterior del fitxer o revertir el commit corresponent, preservant els altres canvis del repositori.

La còpia introduccio_proves es conserva com a referència comparativa. No és un entorn aïllat mentre carregui els mateixos fitxers compartits que producció. No destruir ni substituir una versió operativa sense validació.

## 11. Referència i registre inicial

La introducció UD03, amb 18 diapositives, és el prototip operatiu: sis il·lustracions amb afirmació i pregunta, lectura, debat, presentació del projecte, vuit investigacions individuals i metodologia.

La còpia de migració fou validada pel professor en aspecte, visualització de les 18 diapositives, botons, fletxes, accés directe, pantalla completa i enllaços externs. La migració posterior va conservar el contingut i les figures. La plantilla de nou diapositives inclou la demostració de revelació progressiva; la seva comprovació al navegador resta pendent de registre. La versió 1.1 conserva els fitxers UD03 i ha superat simulacions automatitzades de navegació convencional i progressiva. La validació real al navegador continua pendent.

Aquest protocol fixa les convencions actuals i serà revisable quan es detectin necessitats didàctiques o tècniques noves.

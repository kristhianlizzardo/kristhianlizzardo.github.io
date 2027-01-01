# Portfolio · Kristhian López

Portfolio personal de **Kristhian López**, diseñador gráfico multidisciplinario
(Branding · Dirección de arte · Estrategia · IA generativa), construido como sitio
estático sin dependencias de build ni frameworks.

- **Idioma:** español (`lang="es"`)
- **Paleta del sitio (shell):** blanco / negro / grises. Los colores propios de cada
  marca (por ejemplo el rojo lacre y el marfil de Pata de Gallo) aparecen únicamente
  dentro del contenido de cada caso —muestras, piezas e imágenes—, nunca en la
  cabecera, el menú, los botones o el footer del portafolio.
- **Tipografías locales:** Anton (titulares) y Host Grotesk (texto); Oswald en la página
  de Nítora y Playfair Display Regular (OFL) como muestra tipográfica del caso Gallo.
- **Funciona con `file://`** y con cualquier servidor estático.

## Cómo verlo

```bash
# Desde la carpeta del proyecto
python -m http.server 8124 --bind 127.0.0.1
# Abrir http://127.0.0.1:8124/
```

También puedes abrir `index.html` directamente con doble clic.

> Para navegar por muchas galerías a la vez se recomienda un servidor con hilos;
> el equipo de desarrollo usa un `ThreadingHTTPServer` en el puerto 8124.

## Estructura

```
portfolio-clon/
├─ index.html                  # Home: hero, cifras, perfil, servicios, skills,
│                              #   hub extenso de servicios IA (#ia), grid de 8
│                              #   proyectos, educación, método, CTA y footer
├─ contacto.html               # Página propia de contacto: tarjetas directas y
│                              #   el cuestionario de presupuesto (WhatsApp/correo)
├─ proyectos/                  # Páginas individuales de proyecto
│  ├─ gallo.html               # Pata de Gallo · Casa de tequila (plantilla del portfolio)
│  ├─ gallo/                   #   20 JPG, 20 artes POP (SVG+PDF), 20 logos (SVG+PNG),
│  │                           #   3 redes (PNG+HTML), book.html, Identidad.html,
│  │                           #   marca.css y PlayfairDisplay_400Regular.ttf
│  ├─ Pata-de-Gallo-Book.pdf   #   Manual de marca (48 páginas, ~16 MB)
│  ├─ Pata-de-Gallo-POP.pdf    #   20 artes POP para punto de venta (20 páginas)
│  ├─ monster.html             # Monster · Cola energizante (plantilla del portfolio)
│  ├─ monster/                 #   8 JPG de aplicaciones, 3 PNG sociales + HTML, OKO.webp, book.html
│  ├─ Monster-Book.pdf         #   Book de marca (24 páginas)
│  ├─ coyo.html                # COYO TACO (plantilla del portfolio)
│  ├─ coyo/                    #   56 webp, 3 PNG sociales, logos SVG/PNG, fuentes, book.html
│  ├─ COYO-TACO-Book.pdf       #   Book de marca (24 páginas)
│  ├─ minerva.html             # Cerveza Minerva (plantilla del portfolio)
│  ├─ minerva/                 #   30+ webp de botellas/fotos, logos, paletas, Ficha, fuentes
│  ├─ national.html            # Ficha National Car Rental (plantilla del portfolio)
│  ├─ national/                #   Ficha.png, flota.jpg, Identidad.html y logos SVG/PNG
│  ├─ pulso.html               # Caso Pulso (plantilla del portfolio)
│  ├─ pulso/                   #   24 piezas WebP + portada + SVGs + oswald.ttf + OFL
│  ├─ tajo.html                # Caso TAJO (plantilla del portfolio)
│  ├─ tajo/                    #   38 piezas WebP + portada + oswald.ttf + OFL
│  ├─ nitora.html              # Caso Nítora (plantilla del portfolio)
│  └─ nitora/                  #   36 piezas WebP + oswald.ttf + OFL.txt
└─ assets/
   ├─ css/
   │  ├─ styles.css            # Estilos del sitio, home y formulario de presupuesto
   │  └─ project.css           # Estilos de las páginas de caso + lightbox
   ├─ js/
   │  ├─ main.js               # Tema, menú móvil, scroll, nav activa, reveals
   │  ├─ presupuesto.js        # Formulario de presupuesto: valida y compone WhatsApp/correo
   │  └─ project.js            # Lightbox de las páginas de caso (teclado/táctil)
   ├─ fonts/                   # Anton + Host Grotesk (locales)
   └─ img/
      ├─ portrait.png          # Retrato recortado
      ├─ favicon.svg
      └─ cta-splash*.svg
```

## Proyectos: páginas individuales, no tarjetas con modal

La sección **Proyectos** del home muestra una cuadrícula de 8 marcas. Al hacer clic
en cualquier tarjeta se navega a su **propia página**, que incluye el contenido completo
y todas sus imágenes.

### Marcas de ZIP: Pata de Gallo, Monster, COYO TACO, Cerveza Minerva, National, Pulso, Nítora y TAJO

Cada página (`proyectos/<slug>.html`, generada con la plantilla del portfolio) incluye:

- Migas de pan y enlace de vuelta al listado.
- Titular, frase conceptual y ficha.
- Etiquetas de desarrollo (identidad, packaging, fotografía, redes, etc.).
- **Galería completa en masonry con todas las imágenes** del proyecto.
- Lightbox propio con navegación anterior/siguiente, teclado (←/→/Esc) y contador.
- Paginador al proyecto anterior/siguiente.
- Enlace de atribución a la fuente original.

Los recursos de cada marca se sirven localmente desde `proyectos/<slug>/` (y los books
en `proyectos/*.pdf`), por lo que el sitio no depende de recursos remotos para funcionar.

### Detalle por marca

**Pata de Gallo · Casa de tequila** (`proyectos/gallo.html` + `proyectos/gallo/`,
`Pata-de-Gallo-Book.pdf` y `Pata-de-Gallo-POP.pdf`) es el estudio de identidad para una
casa de tequila mexicana presentado como **proyecto conceptual de N-A-G-C**. La página,
con el mismo shell gris/negro del portafolio, organiza el material del ZIP en ocho
secciones (sistema de marca, la colección, arquitectura conceptual, objetos/tienda/
servicio, artes POP, archivos maestros, campaña y producción/créditos) y reúne
**63 piezas en el lightbox común**: 20 escenas JPG (4 botellas de la colección, 4
espacios y 12 objetos), **20 artes POP** editables con SVG y PDF (cartel, menú, mantel,
posavasos, pendón, hablador, etc.), **20 logotipos** en SVG y PNG a 4096 px (firmas,
nombres, patas y sellos en variantes original, negro, marfil y oro) y **3 piezas de
redes** (1080 × 1350, 1080 × 1920 y 1080 × 1080) con sus plantillas HTML. Incluye el
manual `Pata-de-Gallo-Book.pdf` de 48 páginas, el `Pata-de-Gallo-POP.pdf` de 20 páginas,
la presentación original `gallo/Identidad.html` y el manual HTML `gallo/book.html`
(conservados con su diseño y su tipografía Playfair Display Regular, OFL), y la paleta
Carbón `#191613`, Lacre `#C52125`, Marfil `#F4E4C9` y Latón `#C6A46A`. El book no indica
año ni cliente; las sedes, botellas e instalaciones son simulaciones generadas con IA no
verificadas, los productos no están certificados, no se comprobaron registros de marca ni
disponibilidad comercial y la segunda ruta cromática de etiquetas no es final. La página
lo indica en avisos, junto con el aviso de consumo responsable y exclusivo para personas
adultas. La tarjeta del home usa `proyectos/gallo/3.jpg` y el paginador encadena
Gallo → Monster.

**Monster · Cola energizante** (`proyectos/monster.html` + `proyectos/monster/`,
`Monster-Book.pdf`) es un estudio independiente de identidad y envase (N-A-G-C): la
firma atribuida a OKO en la lámina de 2024 (detalle `Monster-OKO.png` y lámina
original `OKO.webp`, con su aviso de no reproducirla comercialmente), reglas de
margen (10 % a cada lado), prueba de lectura a 320/180 px y filete blanco sobre
aluminio negro, paleta lima/carbón/espuma/cola, tipografías Barlow Condensed Bold
(con OFL) y Arial, **8 aplicaciones** simuladas con IA (lata, cola y hielo, anilla,
trío de latas, caja de seis, vehículo, refrigerador y camiseta) y **3 piezas para
redes** (publicación vertical 1080 × 1350, historia 1080 × 1920 y cuadrado
1080 × 1080) con PNG y HTML editable (`red0/1/2.html`) en el lightbox común
(12 imágenes). Incluye el `Monster-Book.pdf` de 24 páginas, la presentación original
`monster/Identidad.html` y el aviso de que el paquete no incluye autorización
comercial y las simulaciones pueden variar en letras y trazos.

`proyectos/nitora.html` usa **la misma plantilla y tema gris/negro** que los demás
casos (cabecera, menú, CTA, footer, botón de tema, `project.css` y `project.js`).
A partir del contenido del ZIP se generó: hero con titular, frase, ficha
(industria, propuesta conceptual, 2026) y etiquetas; secciones El caso / El reto /
La solución, y una galería masonry con las **36 piezas** y el lightbox común
(navegación por teclado, contador y gestos). Las imágenes y la fuente original
siguen en `proyectos/nitora/` (la fuente Oswald y su OFL se conservan en la carpeta
aunque la página use las tipografías del sitio). La propuesta es conceptual y sus
fotografías/simulaciones se generaron con IA, según el LEEME del ZIP.

**TAJO** (`proyectos/tajo.html` + `proyectos/tajo/`) es la propuesta de identidad
para una productora audiovisual independiente (2026). Se integró con la misma
plantilla gris/negra: ficha (Producción audiovisual · Propuesta conceptual · 2026),
etiquetas, secciones *El caso / El reto / La solución* («El corte cambia la
historia») y **38 piezas** en la galería con el lightbox común. La tarjeta del home
usa `proyectos/tajo/portada.webp` y el paginador encadena TAJO → Nítora.

**Pulso** (`proyectos/pulso.html` + `proyectos/pulso/`) es la identidad conceptual
para una plataforma de software de trading (2026). Usa la misma plantilla gris/negra:
ficha (Software de trading · Propuesta conceptual · 2026), etiquetas, secciones
*El caso / El reto / La solución* («El mercado, a tu ritmo») y **24 piezas** en la
galería con el lightbox común. La tarjeta usa `proyectos/pulso/portada.webp` y el
paginador encadena Pulso → TAJO → Nítora.

**National Car Rental** (`proyectos/national.html` + `proyectos/national/`) es una
ficha de referencia de identidad visual (no un caso narrativo): sistema de logos
National/Emerald Club en versiones clara y oscura (SVG/PNG), paleta de seis colores
con sus hex, tipografías Open Sans y Playfair Display Italic, aplicación en flota y
señalización, y una galería con la lámina `Ficha.png`, `flota.jpg` y los logos.
Incluye un enlace a la ficha original `national/Identidad.html` y a la fuente
`nationalcar.com`, con el aviso de que es material de referencia no oficial.

**COYO TACO** (`proyectos/coyo.html` + `proyectos/coyo/`, `COYO-TACO-Book.pdf`) es un
estudio visual independiente de la marca de comida callejera mexicana en Miami: firma
horizontal blanca con sombra turquesa (SVG maestro y PNG transparente), paleta
web/SVG de seis colores, paleta aproximada del adhesivo de cinco, tipografías del
sitio (Veneer Three, SignPainter HouseScript, Helvetica Neue LT Std Ex; nombres
mostrados en Barlow Condensed), la foto del adhesivo «Tacos hasta las 4 AM» como
referencia aportada, **3 piezas para redes** (publicación 4:5, historia 9:16 y
cuadrado 1:1, con PNG y HTML editable) y **56 fotografías** en la galería con el
lightbox común (60 imágenes en total). Incluye descarga del `COYO-TACO-Book.pdf`
(24 páginas), enlace a la presentación original `coyo/Identidad.html` y a la fuente
`coyo-taco.com`, con el aviso de que es un estudio independiente no oficial.

**Cerveza Minerva** (`proyectos/minerva.html` + `proyectos/minerva/`) es el archivo
visual de la marca cervecera: firma en negro/blanco (SVG/PNG), paleta web de seis
colores y referencia tipográfica (Bebas Neue / Gotham), **7 etiquetas de línea**
(Viena, Pale Ale, IPA, Stout, Colonial, Lager Light, Cero) y **4 variaciones
ilustradas** (Diosa Blanca, ITA, Playacar, San Cristóbal) en tarjetas con lightbox,
la colaboración **No Save Point · Mezcal IPA (2020)** con Run the Jewels (cartel,
RTJ.jpg y paleta del cartel), y un archivo fotográfico de 17 imágenes más la
`Ficha.png`. Incluye enlace a `minerva/Identidad.html` y a la fuente, con el aviso de
análisis independiente.

## Página de contacto y presupuesto (`contacto.html`)

El botón **Hablemos** de la cabecera (en el home y en las 8 páginas de proyecto),
el enlace **Contacto** del menú y el botón **Solicitar presupuesto** de la banda
final del home llevan a la página propia **`contacto.html`** (en las páginas de
`proyectos/` el enlace es `../contacto.html`; los enlaces de navegación de esa
página vuelven a `index.html#sección`). Esa página concentra todas las vías de
contacto y el cuestionario; el home solo conserva una banda CTA resumida.

El cuestionario está inspirado en el formulario público de
marcocreativo.es/presupuesto: misma arquitectura de preguntas, con textos propios y
adaptados a los servicios de Kristhian. Son cuatro bloques —Tus datos · Tu producto
o servicio · La marca · Inversión y tiempos— con las mismas preguntas del original
(nombre, país, cómo nos conoció, producto, sector, mercado, tamaño de empresa, plan
de negocio, diferencial, canales, web, motivo de marca, alcance, nombre,
aplicaciones, presupuesto, experiencia previa, fecha límite y comentarios), más
casillas de alcance ampliadas con packaging, redes, campaña y contenido con IA. Los
rangos de presupuesto se adaptaron a dólares orientativos (de «Aún no lo defino» y
«Menos de US$300» hasta «Más de US$5.000», con campo libre para otra moneda o monto
exacto).

Como el sitio es estático y no tiene backend, el formulario no hace POST a un
servidor: `assets/js/presupuesto.js` (cargado solo en `contacto.html`) valida los
campos obligatorios (con mensajes, estados de error y foco), compone un mensaje de
texto ordenado con todas las respuestas y lo envía por **WhatsApp**
(`https://wa.me/584124010520`) o por **correo**
(`mailto:kristhianlizzardo@gmail.com`; el texto completo se copia al portapapeles
por si el cliente de correo recorta el cuerpo). Incluye botón de copiar, limpieza en
dos clics y borrador local en `localStorage` (`kl_brief_draft_v1`, sin el
consentimiento y sin el campo trampa). Las tres tarjetas superiores y el footer
muestran los mismos datos directos: WhatsApp **+58 412 401 0520**, correo
`kristhianlizzardo@gmail.com` y teléfono. La página funciona igual por `http://`,
por `file://` y en GitHub Pages, y fue verificada con navegación real del botón
Hablemos, en 1440, 390, tema oscuro y `file://` (validación, mensaje `wa.me`,
borrador, limpieza, 0 errores de consola).

## Hub de servicios de inteligencia artificial (`#ia` en el home)

El home incluye una sección extensa de venta de servicios IA, ubicada entre
Competencias y Proyectos y enlazada desde el ítem **IA** del menú principal
(desktop y móvil, posición 04; en las páginas internas el enlace es
`index.html#ia` / `../index.html#ia`) y desde el enlace **Servicios IA** del
footer de las 10 páginas. Su contenido se inspiró en el análisis de
higgsfield.ai (suite creativa IA: imagen, video, voz, agentes) y de los perfiles
`ricardoalmeida.ia` (foto/imagen con IA, prompts y método) y `rafaelfranco.ia`
(formación y negocio digital con IA), pero con textos y propuestas propias y
sin copiar su contenido.

Bloques de la sección (clases `iah-*`, estilos al final de `styles.css`):

- **Hero de posicionamiento** («Tu marca, producida con IA y criterio de
  diseñador»), CTAs a `contacto.html#presupuesto` y WhatsApp, y datos reales
  del estudio (desde 2011, 8 marcas en el portafolio, branding + IA, entrega
  revisada).
- **7 servicios**: branding potenciado con IA; foto de producto/empaque y
  escenas; contenido para redes y campañas; video/reels/anuncios; biblioteca de
  prompts y plantillas; capacitación/talleres/mentoría; flujos creativos y
  automatización.
- **6 ejemplos reales** del portafolio con enlace al caso: Pata de Gallo
  (`gallo/4.jpg`, `5.jpg`, `9.jpg`), Monster (`monster/1.jpg`), Pulso y Nítora
  (portadas), con aviso de que Gallo/Monster son simulaciones conceptuales.
- **4 paquetes por alcance y sin precios** (Impulso IA, Marca IA destacado,
  Motor de contenido IA, Equipo IA), cada uno con entregables y CTA al brief.
- **Proceso de 5 pasos**, **stack de herramientas** (las verificadas
  Illustrator/Photoshop/Figma/ChatGPT más las familias de IA que el usuario
  indicó: Claude, Midjourney, Firefly, Gemini/Nano Banana, DALL·E/Leonardo/SD,
  Runway/Kling/Veo/Higgsfield, CapCut/Canva y voz/avatar), **FAQ** con
  `<details>` nativo y **CTA final** oscuro al brief y WhatsApp.
- Responsive verificado en 1440, 1024 y 390 px (menú móvil de 8 ítems, 0
  desbordes, 18/18 imágenes, acordeón y ancla `#ia` operativos).

## Contenido

Los datos personales (nombre, título, contacto, formación, competencias, metodología
y herramientas) proceden de la hoja de vida de Kristhian López. El contenido de los
proyectos (textos, fichas, años e imágenes) procede de los paquetes ZIP de cada marca
(Pata de Gallo, Monster, COYO TACO, Minerva, National, Pulso, Nítora y TAJO) y se
presenta con enlace a la fuente cuando aplica. La propuesta de Nítora es conceptual y
sus fotografías/simulaciones se generaron con IA, según su propio LEEME; en Monster
las aplicaciones también son simulaciones con IA y el logotipo de referencia se
atribuye a OKO (2024), sin autorización comercial incluida en el paquete; Pata de
Gallo es un estudio conceptual sin año ni cliente y con imágenes generadas por IA.

## Características técnicas

- Tema claro/oscuro persistente (`localStorage` → `portfolio_theme`).
- Menú móvil off-canvas con foco gestionado y cierre con Escape.
- Scroll suave y sección activa en la navegación (IntersectionObserver).
- Animaciones de entrada respetando `prefers-reduced-motion`.
- Galerías con `loading="lazy"` y visores propios sin librerías.
- Formulario de presupuesto sin librerías, con validación nativa y salida por
  WhatsApp/correo; funciona en `file://` y en GitHub Pages.
- Responsive verificado en 1440, 1024, 768 y 390 px, sin desbordes horizontales
  ni errores de consola/recursos (salvo el falso positivo del analizador sobre la
  plantilla JS `nitora/'+id+'.webp`, que no es una ruta real).

## Publicación

El repositorio público `kristhianlizzardo/kristhianlizzardo.github.io` se publica con
GitHub Pages desde la rama `main` en <https://kristhianlizzardo.github.io/>. Publicar
es hacer commit y `git push origin main`; Pages reconstruye el sitio en ~30–60 s.
Los archivos PDF grandes (el book de Gallo pesa ~16 MB) entran dentro de los límites
de GitHub.

## Notas de mantenimiento

- Las 8 páginas de proyecto (`gallo`, `monster`, `coyo`, `minerva`, `national`,
  `pulso`, `tajo`, `nitora`), `index.html` y `contacto.html` comparten cabecera,
  menú, CTA y footer; cualquier cambio de navegación debe replicarse en las 10
  páginas. El menú tiene 8 destinos (Inicio, Perfil, Servicios, **IA**,
  Proyectos, Formación, Método, Contacto); el menú móvil numera los ítems
  `01`–`08` con la variable `--i` correspondiente, y el footer incluye
  «Servicios IA» → `#ia`. Los enlaces de contacto apuntan a `contacto.html` en la raíz y a
  `../contacto.html` desde `proyectos/`; dentro de `contacto.html` los enlaces de
  secciones del home usan `index.html#id`. El paginador de proyectos encadena
  Gallo → Monster → COYO TACO → Cerveza Minerva → National Car Rental → Pulso →
  TAJO → Nítora → Todos los proyectos.
- Las rutas de assets y enlaces en `proyectos/` usan el prefijo `../`; los recursos
  propios de cada marca se referencian como `<slug>/<archivo>`.
- Los generadores y verificadores viven fuera del repo, en
  `…/AppData/Local/Temp/opencode/marco/build-projects/`. **No volver a ejecutar
  `build-pages.mjs` ni `build-minerva/tajo/pulso.mjs`**: sobrescriben páginas y
  enlaces editados a mano. `move-contact.mjs` fue una migración puntual ya aplicada
  (creó `contacto.html`, movió el formulario y reescribió los enlaces de contacto):
  no debe re-ejecutarse porque el bloque ya no existe en `index.html`.
  `build-gallo.mjs` solo afecta a Gallo: regenera
  `proyectos/gallo.html`, vuelve a copiar `proyectos/gallo/` desde el ZIP original y
  reinyecta el favicon en `Identidad.html`, `book.html` y `redes/pieza*.html`; los
  cambios manuales dentro de `proyectos/gallo/` se perderían al re-ejecutarlo.
- Verificación antes de publicar: `node verify-refs.mjs` (referencias rotas y
  caracteres de reemplazo), `node check-case.mjs` (mayúsculas/minúsculas de rutas) y
  `node verify-pages.mjs <url> <ancho> <alto> <prefijo>` (render, imágenes, lightbox,
  consola y respuestas HTTP) desde la carpeta `build-projects/`.
- El contenido y las imágenes de terceros se usan como referencia/portafolio;
  respeta los derechos de autor correspondientes antes de una publicación pública.

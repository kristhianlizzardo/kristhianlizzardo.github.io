# Portfolio · Kristhian López

Portfolio personal de **Kristhian López**, diseñador gráfico multidisciplinario
(Branding · Dirección de arte · Estrategia · IA generativa), construido como sitio
estático sin dependencias de build ni frameworks.

- **Idioma:** español (`lang="es"`)
- **Paleta del sitio:** blanco / negro / grises (sin rojo)
- **Tipografías locales:** Anton (titulares) y Host Grotesk (texto); Oswald en la página de Nítora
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
│                              #   grid de 7 proyectos, educación, método/IA, contacto
├─ proyectos/                  # Páginas individuales de proyecto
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
   │  ├─ styles.css            # Estilos del sitio y del home
   │  └─ project.css           # Estilos de las páginas de caso + lightbox
   ├─ js/
   │  ├─ main.js               # Tema, menú móvil, scroll, nav activa, reveals
   │  └─ project.js            # Lightbox de las páginas de caso (teclado/táctil)
   ├─ fonts/                   # Anton + Host Grotesk (locales)
   └─ img/
      ├─ portrait.png          # Retrato recortado
      ├─ favicon.svg
      └─ cta-splash*.svg
```

## Proyectos: páginas individuales, no tarjetas con modal

La sección **Proyectos** del home muestra una cuadrícula de 7 marcas. Al hacer clic
en cualquier tarjeta se navega a su **propia página**, que incluye el contenido completo
y todas sus imágenes.

### Marcas de ZIP: Monster, COYO TACO, Cerveza Minerva, National, Pulso, Nítora y TAJO

Cada página (`proyectos/<slug>.html`, generada con la plantilla del portfolio) incluye:

- Migas de pan y enlace de vuelta al listado.
- Titular, frase conceptual y ficha.
- Etiquetas de desarrollo (identidad, packaging, fotografía, redes, etc.).
- **Galería completa en masonry con todas las imágenes** del proyecto.
- Lightbox propio con navegación anterior/siguiente, teclado (←/→/Esc) y contador.
- Paginador al proyecto anterior/siguiente.
- Enlace de atribución a la fuente original.

Los recursos de cada marca se sirven localmente desde `proyectos/<slug>/` (y los books
en `proyectos/Monster-Book.pdf` y `proyectos/COYO-TACO-Book.pdf`), por lo que el sitio
no depende de recursos remotos para funcionar.

### Detalle por marca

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

## Contenido

Los datos personales (nombre, título, contacto, formación, competencias, metodología
y herramientas) proceden de la hoja de vida de Kristhian López. El contenido de los
proyectos (textos, fichas, años e imágenes) procede de los paquetes ZIP de cada marca
(Monster, COYO TACO, Minerva, National, Pulso, Nítora y TAJO) y se presenta con enlace
a la fuente cuando aplica. La propuesta de Nítora es conceptual y sus
fotografías/simulaciones se generaron con IA, según su propio LEEME; en Monster las
aplicaciones también son simulaciones con IA y el logotipo de referencia se atribuye a
OKO (2024), sin autorización comercial incluida en el paquete.

## Características técnicas

- Tema claro/oscuro persistente (`localStorage` → `portfolio_theme`).
- Menú móvil off-canvas con foco gestionado y cierre con Escape.
- Scroll suave y sección activa en la navegación (IntersectionObserver).
- Animaciones de entrada respetando `prefers-reduced-motion`.
- Galerías con `loading="lazy"` y visores propios sin librerías.
- Responsive verificado en 1440, 1024, 768 y 390 px, sin desbordes horizontales
  ni errores de consola/recursos (salvo el falso positivo del analizador sobre la
  plantilla JS `nitora/'+id+'.webp`, que no es una ruta real).

## Notas de mantenimiento

- Las 7 páginas de proyecto (`monster`, `coyo`, `minerva`, `national`, `pulso`,
  `tajo`, `nitora`) comparten cabecera, menú, CTA y footer con el home; cualquier
  cambio de navegación debe replicarse en `index.html` y en esas páginas. El paginador
  encadena Monster → COYO TACO → Cerveza Minerva → National Car Rental → Pulso → TAJO
  → Nítora → Todos los proyectos.
- Las rutas de assets y enlaces en `proyectos/` usan el prefijo `../`; los recursos
  propios de cada marca se referencian como `<slug>/<archivo>`.
- El contenido y las imágenes de terceros se usan como referencia/portafolio;
  respeta los derechos de autor correspondientes antes de una publicación pública.

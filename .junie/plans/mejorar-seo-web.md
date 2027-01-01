---
sessionId: session-270101-222446-j6yg
---

# Prioridades SEO

### Diagnóstico (rama `feature/seo`)
La web es una SPA de Vue 3 + Vite + vue-router (`/` y `/quienes-somos`), publicada con GitHub Pages desde `.github/workflows/deploy.yml`.

| # | Problema | Impacto |
|---|---|---|
| 1 | `/quienes-somos` se sirve desde `404.html` (el workflow hace `cp dist/index.html dist/404.html`), así que responde con **HTTP 404** | Crítico: Google no la indexa |
| 2 | El HTML inicial es solo `<div id="app">`; el texto y los proyectos (`fetch('data.json')` en `HomeView.vue`) dependen de JavaScript | Alto |
| 3 | Falta `public/CNAME` para `makerstoledo.es` y no hay URL canónica | Alto: posible contenido duplicado con `makerstoledo.github.io` |
| 4 | El `<head>` solo tiene `<title>MAKERS Toledo</title>` en todas las rutas: no hay description, Open Graph ni Twitter | Alto |
| 5 | No hay `robots.txt` ni `sitemap.xml` | Medio |
| 6 | No hay datos estructurados, aunque `FooterBar.vue` tiene el nombre legal, el registro y el NIF | Medio |
| 7 | En la portada el h1 es solo la imagen del logo y no hay texto que explique qué es la asociación | Medio |
| 8 | `header.png` pesa 1,5 MB, las imágenes no tienen `width`/`height` ni `loading="lazy"`, se carga todo el JS de Bootstrap aunque solo se usa el menú desplegable (collapse) y `favicon.svg` no se usa | Bajo/medio (Core Web Vitals) |
| 9 | `AboutView.vue` abre un `<main>` dentro del `<main>` de `App.vue` | Bajo |

### Acciones ordenadas por prioridad
**P1. Crítico: que Google pueda indexar**
1. Generar el HTML de cada ruta con `vite-ssg`: `index.html`, `quienes-somos.html` y un `404.html` real con `noindex`. También se elimina la copia de `404.html` del workflow.
2. Importar los proyectos en la compilación (`src/data/projects.json`) para que aparezcan en el HTML.
3. Configurar el dominio `makerstoledo.es` con `public/CNAME` y usarlo en todas las URLs absolutas.

**P2. Alto: metadatos y rastreo**
4. Poner en cada ruta su propio `title`, `description`, `canonical`, Open Graph y Twitter Card con `@unhead/vue`.
5. Añadir `robots.txt` y `sitemap.xml`.
6. Añadir JSON-LD `NGO`/`Organization` con el nombre legal, el NIF, el logo, Toledo y el enlace a Instagram (`sameAs`).

**P3. Medio: contenido de la página**
7. En la portada, añadir un h1 con texto y un párrafo breve bajo el logo. La descripción sale de `AboutView`.
8. Quitar el `<main>` duplicado de `AboutView.vue`.

**P4. Rendimiento e imagen de marca**
9. Optimizar `header.png` y crear una imagen para redes sociales de 1200×630 que pese poco.
10. Añadir `width`/`height`, `loading="lazy"` y `decoding="async"` a las imágenes de proyectos.
11. Cargar solo el `collapse` de Bootstrap y solo en el cliente.
12. Usar `favicon.svg` y añadir `apple-touch-icon`.

**P5. Acciones manuales (fuera del repositorio)**
- DNS de `makerstoledo.es`: registros A/AAAA (o ALIAS) hacia GitHub Pages y `CNAME www` hacia `makerstoledo.github.io`.
- En GitHub, **Settings → Pages → Custom domain**: `makerstoledo.es` y activar *Enforce HTTPS*.
- Google Search Console: verificar el dominio, enviar `https://makerstoledo.es/sitemap.xml` y pedir la indexación.
- Poner el enlace a `https://makerstoledo.es` en la biografía de Instagram y en los perfiles de las entidades con las que colaboráis (enlaces externos).
- Más adelante: publicar más contenido (una página por taller o proyecto) y crear un perfil de empresa en Google si tenéis una sede física.

# Requirements

### Overview & Goals
Que Google indexe todas las páginas de MAKERS Toledo con contenido completo, títulos y descripciones propios y una vista previa correcta al compartir, bajo el dominio canónico `https://makerstoledo.es`.

### Scope
**In Scope**
- Prerenderizado estático con `vite-ssg` y un 404 real.
- Proyectos incluidos en la compilación.
- `CNAME`, `robots.txt` y `sitemap.xml`.
- Metadatos por ruta, Open Graph, Twitter y JSON-LD.
- Texto mínimo en la portada (h1 y párrafo) y arreglo del `<main>` duplicado.
- Optimización de imágenes, Bootstrap y favicon.
- Actualizar el README (Node 22, dominio, cómo añadir proyectos).

**Out of Scope**
- Configurar el DNS, GitHub Pages y Search Console (se documentan como acciones manuales).
- Nuevas secciones o páginas de contenido, y páginas individuales por proyecto.
- Analítica y cookies.

### User Stories
- Como persona que busca "makers Toledo" o "talleres maker Toledo", quiero encontrar la web con un título y una descripción claros.
- Como usuario que comparte un enlace en WhatsApp o Instagram, quiero ver una vista previa con imagen, título y descripción.
- Como miembro de la asociación, quiero añadir un proyecto editando un JSON y que aparezca indexado tras el deploy.

### Functional Requirements
- `GET /` y `GET /quienes-somos` devuelven **200** con el texto completo en el HTML, sin ejecutar JS.
- Las URLs inexistentes devuelven **404** con una página "Página no encontrada" que lleva `<meta name="robots" content="noindex">`.
- Cada ruta tiene su `<title>`, `meta description`, `link rel=canonical` (`https://makerstoledo.es/...`), `og:*` y `twitter:*`.
  - Inicio: título «MAKERS Toledo · Asociación maker sin ánimo de lucro en Toledo»; descripción «Asociación sin ánimo de lucro de Toledo que fomenta la cultura maker, la creatividad y la experimentación con talleres y proyectos colaborativos abiertos a todos.»
  - Quiénes somos: título «Quiénes somos · MAKERS Toledo»; descripción «Conoce la misión, visión y valores de MAKERS Toledo: cultura maker, conocimiento abierto, colaboración, sostenibilidad e inclusión al servicio de la comunidad.»
- En la portada se ven un h1 con texto y un párrafo breve bajo el logo; el aspecto general del hero no cambia.
- `robots.txt` permite todo el rastreo y apunta al sitemap; `sitemap.xml` lista `/` y `/quienes-somos`.
- El JSON-LD es válido y tiene `@type: NGO`, `name`, `legalName`, `taxID`, `url`, `logo`, `sameAs` y `address` (Toledo, Castilla-La Mancha, ES).

### Non-Functional Requirements
- El comportamiento en el navegador no cambia: el menú móvil, «Leer más» y la navegación funcionan igual, sin avisos de hidratación.
- La imagen para redes sociales pesa menos de 300 KB y el fondo del hero mucho menos que 1,5 MB.

# Technical Design

### Current Implementation
- `src/main.js`: `createApp(App).use(router).mount('#app')` e importa `bootstrap.bundle.min.js` completo.
- `src/router/index.js`: exporta un router con `createWebHistory`, las rutas `home` y `about`, y `scrollBehavior`.
- `src/views/HomeView.vue`: carga `public/data.json` con `fetch` en `onMounted`, con estados de carga y error; el h1 contiene solo el `<img>` de `logo_horizontal.png`.
- `src/views/AboutView.vue`: tiene un `<main>` propio y buena jerarquía h1/h2/h3.
- `.github/workflows/deploy.yml`: Node 22, `npm run build` y `cp dist/index.html dist/404.html`.
- `index.html`: el `<head>` es mínimo.

### Key Decisions
- **`vite-ssg` + `@unhead/vue`** (elegido por el usuario): HTML completo por ruta y `useHead` integrado.
- **`dirStyle: 'flat'`** (el valor por defecto): genera `quienes-somos.html` y `404.html`. GitHub Pages sirve `/quienes-somos` con 200 sin añadir la barra final, y usa `404.html` para las rutas desconocidas.
- **Proyectos importados en la compilación**: se mueven de `public/data.json` a `src/data/projects.json`; cada push vuelve a compilar y publicar.
- **Metadatos centralizados** en `src/seo.js` (constantes y el helper `useSeo`) para no repetir lógica en cada vista.
- **`robots.txt` y `sitemap.xml` estáticos** en `public/`: con dos rutas no hace falta generarlos.

### Proposed Changes
- `package.json`: `"build": "vite-ssg build"`; dependencias `vite-ssg` y `@unhead/vue`.
- `vite.config.js`: `ssgOptions: { entry: 'src/main.js', script: 'async', formatting: 'minify', dirStyle: 'flat' }`.
- `src/main.js`: `export const createApp = ViteSSG(App, { routes, base: import.meta.env.BASE_URL, scrollBehavior }, ({ isClient }) => { if (isClient) import('bootstrap/js/dist/collapse') })`. Se quita el bundle completo de Bootstrap.
- `src/router/index.js`: exporta `routes` y `scrollBehavior`, no una instancia del router. Se añaden `/404` y el catch-all `/:pathMatch(.*)*` → `NotFoundView` (vite-ssg ignora las rutas dinámicas, así que solo se genera `/404`).
- `src/views/NotFoundView.vue` (nuevo): h1 «Página no encontrada», enlace al inicio, `useSeo({ noindex: true })`.
- `HomeView.vue`: `import data from '../data/projects.json'`; se quitan `fetch` y los estados de carga y error. El logo sale del h1 y se añade `<h1>Cultura maker, creatividad y experimentación en Toledo</h1>` con un `<p class="lead">` que resume la misión. Las imágenes llevan `width`, `height`, `loading="lazy"` y `decoding="async"`.
- `AboutView.vue`: `<main>` → `<div>`; se llama a `useSeo(...)`.
- `App.vue`: `useHead` global con `htmlAttrs.lang='es'`, `og:site_name`, `og:locale=es_ES` y el JSON-LD.
- `index.html`: se mantiene la plantilla; el favicon pasa a `favicon.svg` con `logo.png` como alternativa y se añade `apple-touch-icon`.
- `public/`: nuevos `CNAME` (`makerstoledo.es`), `robots.txt`, `sitemap.xml` y `og-image.jpg` (1200×630, comprimida a partir de `header.png`). El fondo del hero se sustituye por una versión WebP/JPG ligera.
- `.github/workflows/deploy.yml`: se elimina el paso «Add SPA 404 fallback».
- `README.md`: Node ≥ 22, dominio `makerstoledo.es`, cómo añadir proyectos en `src/data/projects.json` y pasos manuales de DNS y Search Console.

### Data Models / Contracts
```js
// src/seo.js
export const SITE_URL = 'https://makerstoledo.es'
export const SITE_NAME = 'MAKERS Toledo'
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`
export function useSeo({ title, description, path = '/', noindex = false }) {
  // useHead: title, meta description, robots, link canonical,
  // og:title/description/url/image/type, twitter:card=summary_large_image
}
export const organizationJsonLd = {
  '@context': 'https://schema.org', '@type': 'NGO',
  name: 'MAKERS Toledo',
  legalName: 'MAKERS Agrupados para el Kacharreo, la Experimentación y el Reciclaje con fines Sociales Toledo',
  taxID: 'G05854260', url: SITE_URL, logo: `${SITE_URL}/logo.png`,
  sameAs: [instagramUrl],
  address: { '@type': 'PostalAddress', addressLocality: 'Toledo', addressRegion: 'Castilla-La Mancha', addressCountry: 'ES' },
}
```

### File Structure
```
public/CNAME               (nuevo)
public/robots.txt          (nuevo)
public/sitemap.xml         (nuevo)
public/og-image.jpg        (nuevo)
public/data.json           → src/data/projects.json (movido)
src/seo.js                 (nuevo)
src/views/NotFoundView.vue (nuevo)
src/main.js, src/router/index.js, src/App.vue,
src/views/HomeView.vue, src/views/AboutView.vue,
index.html, vite.config.js, package.json,
.github/workflows/deploy.yml, README.md (modificados)
```

### Architecture Diagram
```mermaid
graph LR
A[vite-ssg build] --> B[main.js ViteSSG]
B --> C[routes]
C --> D[HomeView]
C --> E[AboutView]
C --> F[NotFoundView]
D --> G[projects.json]
H[seo.js useSeo] --> D
H --> E
H --> F
D --> I[dist/index.html]
E --> J[dist/quienes-somos.html]
F --> K[dist/404.html]
```

### Risks
- **Bootstrap en Node**: usa `document`, así que se importa solo cuando `isClient` (con import dinámico).
- **Hidratación**: las fechas con `Intl` y `new Date('...T00:00:00')` dan el mismo resultado en el servidor y en el cliente porque no dependen de la hora. Hay que evitar `Math.random` y valores parecidos.
- **Cambio de dominio**: hasta que el DNS esté listo, la URL canónica apuntará a `makerstoledo.es`. Conviene publicar cuando el dominio ya resuelva.

# Testing

### Validation Approach
No hay framework de tests y no se añade ninguno. La validación se hace compilando e inspeccionando el HTML generado en `dist/`.

### Key Scenarios
- `npm run build` termina sin errores y genera `dist/index.html`, `dist/quienes-somos.html`, `dist/404.html`, `dist/CNAME`, `dist/robots.txt` y `dist/sitemap.xml`.
- `dist/index.html` contiene el h1 de texto, el párrafo descriptivo y los nombres de los dos proyectos sin ejecutar JS.
- Cada HTML tiene su `<title>`, `meta description`, la URL canónica correcta en `https://makerstoledo.es`, `og:image` y `twitter:card`.
- El JSON-LD se extrae y se valida con `JSON.parse` en Node; incluye `legalName` y `taxID`.
- `npm run preview` + `curl`: `/` y `/quienes-somos` devuelven el contenido prerenderizado.

### Edge Cases
- `dist/404.html` contiene `noindex` y no aparece en `sitemap.xml`.
- El bundle del servidor no importa Bootstrap (la compilación no falla con `document is not defined`).
- El workflow ya no contiene `cp dist/index.html dist/404.html`.
- El tamaño de `og-image.jpg` y del nuevo fondo del hero es inferior a los límites definidos.

# Delivery Steps

### ✓ Step 1: Migrar a prerenderizado estático con vite-ssg
La compilación genera HTML completo para `/`, `/quienes-somos` y un `404.html` real.

- Instalar `vite-ssg` y `@unhead/vue`, y cambiar el script `build` a `vite-ssg build`.
- Añadir `ssgOptions` (`entry: 'src/main.js'`, `dirStyle: 'flat'`, `script: 'async'`, `formatting: 'minify'`) en `vite.config.js`.
- Reescribir `src/main.js` con `ViteSSG` y cargar solo `bootstrap/js/dist/collapse` cuando `isClient`.
- Cambiar `src/router/index.js` para que exporte `routes` y `scrollBehavior`, con la ruta `/404` y el catch-all hacia el nuevo `NotFoundView.vue`.
- Mover `public/data.json` a `src/data/projects.json` e importarlo en `HomeView.vue`, quitando `fetch` y los estados de carga y error.
- Cambiar el `<main>` de `AboutView.vue` por un `<div>`.
- Eliminar el paso «Add SPA 404 fallback» de `deploy.yml`.
- Comprobar que `dist/*.html` contiene el texto y los proyectos, y que el menú y «Leer más» siguen funcionando.

### ✓ Step 2: Configurar dominio y rastreo
El sitio se publica como `makerstoledo.es` con `robots.txt` y `sitemap.xml`.

- Crear `public/CNAME` con `makerstoledo.es`.
- Crear `public/robots.txt` (permite todo el rastreo y enlaza el sitemap).
- Crear `public/sitemap.xml` con `https://makerstoledo.es/` y `https://makerstoledo.es/quienes-somos`.
- Actualizar `README.md`: Node ≥ 22, el dominio, la edición de `src/data/projects.json` y los pasos manuales (DNS, Custom domain + HTTPS, Search Console).
- Comprobar que los tres archivos están en `dist/`.

### ✓ Step 3: Añadir metadatos por ruta y datos estructurados
Cada página tiene su título, descripción, URL canónica, Open Graph y Twitter, y hay un JSON-LD de la organización.

- Crear `src/seo.js` con `SITE_URL`, `DEFAULT_IMAGE`, el helper `useSeo()` y `organizationJsonLd` (nombre legal, NIF, logo, Instagram, Toledo).
- En `App.vue`, añadir un `useHead` global (`lang`, `og:site_name`, `og:locale`) y el script `application/ld+json`.
- Llamar a `useSeo` en `HomeView`, `AboutView` y `NotFoundView` (esta última con `noindex`), con los textos definidos en los requisitos.
- Comprobar los metadatos en cada HTML de `dist/` y validar el JSON-LD con `JSON.parse`.

### ✓ Step 4: Mejorar el contenido de la portada y las imágenes
La portada tiene un h1 con texto y una descripción, y las imágenes son ligeras y tienen sus dimensiones.

- En `HomeView.vue`, sacar el logo del h1 y añadir el h1 «Cultura maker, creatividad y experimentación en Toledo» y un `<p class="lead">` basado en la misión de `AboutView`.
- Crear `public/og-image.jpg` (1200×630, menos de 300 KB) y una versión ligera del fondo del hero para sustituir a `header.png` en `HomeView` y `AboutView`.
- Añadir `width`, `height`, `loading="lazy"` y `decoding="async"` a las imágenes de proyectos.
- En `index.html`, usar `favicon.svg` con `logo.png` como alternativa y añadir `apple-touch-icon`.
- Volver a compilar y comprobar el h1, el tamaño de las imágenes y que no hay avisos de hidratación.
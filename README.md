# MAKERS Toledo

Web de MAKERS Toledo, construida con Vue 3 y Vite.

## Requisitos

- Node.js 22.22.2+ (Node 22 LTS)
- npm

## Desarrollo local

```sh
npm install
npm run dev
```

Vite mostrará la dirección local en la que puedes abrir la web.

## Compilar

```sh
npm run build
npm run preview
```

La compilación de producción se genera en `dist/`.

Los proyectos de la página de inicio se importan desde `src/data/projects.json`, por lo que aparecen en el HTML prerenderizado. Edita el array `projects`: cada elemento incluye `id`, `name` y `description`; `image`, `link` y `date` son opcionales. Si añades una imagen, indica también sus dimensiones originales en `imageWidth` y `imageHeight`. La fecha usa el formato `YYYY-MM-DD`.

## Publicar en GitHub Pages

El workflow de GitHub Actions en `.github/workflows/deploy.yml` compila el sitio y publica `dist/` al actualizar la rama `main`. También puedes iniciarlo manualmente desde **Actions → Deploy to GitHub Pages → Run workflow**, seleccionando `main`.

En los ajustes del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions** como origen de publicación. Si Pages está configurado para publicar una rama o una carpeta como `/root`, puede servir los archivos fuente sin compilar; el origen debe ser **GitHub Actions** para que se publique el artefacto `dist/` generado por Vite.

En **Actions**, espera a que el workflow termine correctamente y abre la URL indicada en el entorno `github-pages`.

El dominio del sitio es `makerstoledo.es`; Vite sirve los recursos desde la raíz del sitio (`/`).

### Configuración manual del dominio

1. En el proveedor DNS, configura los registros A/AAAA (o ALIAS) del dominio raíz hacia GitHub Pages y un registro `CNAME` de `www` hacia `makerstoledo.github.io`.
2. En **Settings → Pages → Custom domain**, configura `makerstoledo.es` y activa **Enforce HTTPS**.
3. Verifica el dominio en Google Search Console y envía `https://makerstoledo.es/sitemap.xml`; después puedes solicitar la indexación de las páginas.
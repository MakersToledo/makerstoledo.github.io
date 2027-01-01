# MAKERS Toledo

Web de MAKERS Toledo, construida con Vue 3 y Vite.

## Requisitos

- Node.js 20.19+ o 22.12+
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

Los proyectos de la página de inicio se cargan desde `public/data.json`. Cada elemento de `projects` incluye `id`, `name` y `description`; `image`, `link` y `date` son opcionales. La fecha usa el formato `YYYY-MM-DD`.

## Publicar en GitHub Pages

El workflow de GitHub Actions en `.github/workflows/deploy.yml` compila el sitio y publica `dist/` al actualizar las ramas `main` o `feature/init`. También puedes iniciarlo manualmente desde **Actions → Deploy to GitHub Pages → Run workflow**, seleccionando una de esas ramas.

En los ajustes del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions** como origen de publicación. Si Pages está configurado para publicar una rama o una carpeta como `/root`, puede servir los archivos fuente sin compilar y la imagen no se mostrará; el origen debe ser **GitHub Actions** para que se publique el artefacto `dist/` generado por Vite.

El workflow comprueba antes de publicar que `dist/logo.png` exista y que `dist/index.html` apunte al JavaScript compilado. En **Actions**, espera a que el workflow termine correctamente y abre la URL indicada en el entorno `github-pages`.

Este repositorio usa el dominio `makerstoledo.github.io`, así que Vite sirve los recursos desde la raíz del sitio (`/`).
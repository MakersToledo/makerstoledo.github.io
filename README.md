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

## Publicar en GitHub Pages

El workflow de GitHub Actions en `.github/workflows/deploy.yml` compila y publica el sitio al actualizar la rama `main`. En los ajustes del repositorio, selecciona **Settings → Pages → Build and deployment → GitHub Actions** como origen de publicación.

Este repositorio usa el dominio `makerstoledo.github.io`, así que Vite sirve los recursos desde la raíz del sitio (`/`).
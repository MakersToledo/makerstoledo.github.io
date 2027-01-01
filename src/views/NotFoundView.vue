<template>
  <section class="container py-5 text-center" aria-labelledby="not-found-title">
    <h1 id="not-found-title" class="display-5 fw-bold">Página no encontrada</h1>
    <p class="lead">No hemos encontrado la página que buscas.</p>
    <RouterLink :to="{ name: 'home' }" class="btn btn-primary">
      Volver al inicio
    </RouterLink>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useSeo } from '../seo.js'

useSeo({
  title: 'Página no encontrada · MAKERS Toledo',
  description: 'La página que buscas no existe o ya no está disponible.',
  path: '/404',
  noindex: true,
})
</script>
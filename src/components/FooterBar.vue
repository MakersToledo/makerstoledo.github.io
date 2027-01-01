<template>
  <footer class="bg-body-tertiary border-top py-4 mt-auto">
    <div class="container text-center small text-body-secondary">
      <p class="fw-semibold text-body mb-2">MAKERS Agrupados para el Kacharreo, la Experimentación y el Reciclaje con fines Sociales Toledo</p>
      <p class="mb-1">
        Registro de Asociaciones sin Ánimo de Lucro de Castilla-La Mancha: 35418 / NIF: G05854260
      </p>
      <a
        class="link-body-emphasis d-inline-flex align-items-center gap-2"
        :href="instagramUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <InstagramIcon />
        <span>@makers.toledo</span>
      </a>
    </div>
  </footer>
</template>

<script setup>
import InstagramIcon from './InstagramIcon.vue'
import { instagramUrl } from '../social.js'
</script>

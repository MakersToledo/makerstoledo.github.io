<template>
  <div class="d-flex min-vh-100 flex-column">
    <HeaderBar />
    <main class="flex-grow-1">
      <RouterView />
    </main>
    <FooterBar />
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import { RouterView } from 'vue-router'
import FooterBar from './components/FooterBar.vue'
import HeaderBar from './components/HeaderBar.vue'
import { organizationJsonLd, SITE_NAME } from './seo.js'

useHead({
  htmlAttrs: { lang: 'es' },
  meta: [
    { property: 'og:site_name', content: SITE_NAME },
    { property: 'og:locale', content: 'es_ES' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(organizationJsonLd),
    },
  ],
})
</script>
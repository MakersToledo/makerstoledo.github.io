<template>
  <div class="d-flex min-vh-100 flex-column">
    <HeaderBar />
    <main class="flex-grow-1">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import HeaderBar from './components/HeaderBar.vue'
</script>
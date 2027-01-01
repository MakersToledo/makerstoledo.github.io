<template>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
      <div class="container">
        <RouterLink class="navbar-brand d-flex align-items-center" to="/" aria-label="MAKERS Toledo, inicio">
          <img src="/logo.png" alt="" height="40" />
        </RouterLink>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavigation"
          aria-controls="mainNavigation"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div id="mainNavigation" class="collapse navbar-collapse">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" exact-active-class="active" to="/">
                Inicio
              </RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink
                class="nav-link"
                active-class="active"
                exact-active-class="active"
                to="/quienes-somos"
              >
                Quiénes somos
              </RouterLink>
            </li>
            <li class="nav-item">
              <a
                class="nav-link d-flex align-items-center gap-2"
                :href="instagramUrl"
                aria-label="Síguenos en Instagram: @makers.toledo (se abre en una pestaña nueva)"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
                <span class="d-lg-none">Instagram</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import InstagramIcon from './InstagramIcon.vue'
import { instagramUrl } from '../social.js'
</script>
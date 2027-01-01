<template>
  <section class="position-relative overflow-hidden">
    <img
      :src="`${baseUrl}header.png`"
      alt=""
      aria-hidden="true"
      class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
      style="filter: blur(6px); transform: scale(1.1)"
    />
    <div
      class="position-absolute top-0 start-0 w-100 h-100 bg-white bg-opacity-50"
      aria-hidden="true"
    ></div>
    <div class="position-relative container py-5 text-center">
      <div class="row justify-content-center">
        <div class="col-10 col-md-6 col-lg-5">
          <h1 class="mb-4">
            <img
              :src="`${baseUrl}logo_horizontal.png`"
              alt="MAKERS Toledo"
              class="img-fluid"
            />
          </h1>
        </div>
      </div>
      <RouterLink :to="{ name: 'about' }" class="btn btn-primary btn-lg">
        Conoce quiénes somos
      </RouterLink>
    </div>
  </section>

  <div class="container py-5">
    <section aria-labelledby="projects-heading">
      <h2 id="projects-heading" class="h3 mb-4">Nuestros proyectos</h2>

      <div v-if="loading" class="d-flex align-items-center gap-2" role="status">
        <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span>Cargando proyectos…</span>
      </div>

      <div v-else-if="error" class="alert alert-danger" role="alert">
        No se han podido cargar los proyectos. Inténtalo de nuevo más tarde.
      </div>

      <p v-else-if="projects.length === 0" class="text-body-secondary">
        Aún no hay proyectos publicados.
      </p>

      <div v-else class="row g-4">
        <div v-for="project in sortedProjects" :key="project.id" class="col-12 col-md-6 col-lg-4">
          <article class="card h-100">
            <div v-if="project.image" class="ratio ratio-4x3 card-img-top overflow-hidden">
              <img :src="project.image" :alt="project.name" class="object-fit-cover" />
            </div>
            <div class="card-body d-flex flex-column">
              <h3 class="card-title h5">{{ project.name }}</h3>
              <time
                v-if="parseProjectDate(project.date)"
                :datetime="project.date"
                class="small text-body-secondary mb-2"
              >
                {{ formatProjectDate(project.date) }}
              </time>
              <p class="card-text">{{ getParagraphs(project)[0] }}</p>
              <template v-if="getParagraphs(project).length > 1">
                <div v-show="expandedProjects.has(project.id)" :id="`project-more-${project.id}`">
                  <p
                    v-for="(paragraph, index) in getParagraphs(project).slice(1)"
                    :key="index"
                    class="card-text"
                  >
                    {{ paragraph }}
                  </p>
                </div>
                <button
                  type="button"
                  class="btn btn-link p-0 mb-3 align-self-start"
                  :aria-expanded="expandedProjects.has(project.id)"
                  :aria-controls="`project-more-${project.id}`"
                  @click="toggleProject(project.id)"
                >
                  {{ expandedProjects.has(project.id) ? 'Leer menos' : 'Leer más' }}
                </button>
              </template>
              <a
                v-if="project.link"
                :href="project.link"
                class="btn btn-outline-primary mt-auto align-self-start"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver proyecto
              </a>
            </div>
          </article>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
          <article
            class="card h-100 border-2 border-primary bg-body-tertiary text-center"
            style="border-style: dashed"
          >
            <div class="ratio ratio-4x3 card-img-top" aria-hidden="true">
              <div class="d-flex align-items-center justify-content-center">
                <span
                  class="rounded-circle d-inline-flex align-items-center justify-content-center fs-1 fw-bold text-bg-primary"
                  style="width: 5rem; height: 5rem"
                >
                  +
                </span>
              </div>
            </div>
            <div class="card-body d-flex flex-column">
              <h3 class="card-title h5">¡Muchos más proyectos por venir!</h3>
              <p class="card-text">
                Estamos preparando nuevos talleres y actividades. Si tienes una idea o quieres
                colaborar, nos encantará conocerte.
              </p>
              <a
                class="btn btn-outline-primary mt-auto align-self-center"
                :href="instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="d-inline-flex align-items-center gap-2">
                  <InstagramIcon />
                  Síguenos en Instagram
                </span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import InstagramIcon from '../components/InstagramIcon.vue'
import { instagramUrl } from '../social.js'

const baseUrl = import.meta.env.BASE_URL
const projects = ref([])
const loading = ref(true)
const error = ref(false)
const expandedProjects = reactive(new Set())
const sortedProjects = computed(() =>
  [...projects.value].sort((first, second) => {
    const firstDate = parseProjectDate(first.date)?.getTime()
    const secondDate = parseProjectDate(second.date)?.getTime()

    if (firstDate === undefined) return secondDate === undefined ? 0 : 1
    if (secondDate === undefined) return -1
    return secondDate - firstDate
  }),
)

function parseProjectDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null

  const date = new Date(`${value}T00:00:00`)
  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== Number(value.slice(0, 4)) ||
    date.getMonth() !== Number(value.slice(5, 7)) - 1 ||
    date.getDate() !== Number(value.slice(8, 10))
  ) {
    return null
  }

  return date
}

function getParagraphs(project) {
  return project.description.split('\n\n')
}

function toggleProject(id) {
  if (expandedProjects.has(id)) {
    expandedProjects.delete(id)
  } else {
    expandedProjects.add(id)
  }
}

function formatProjectDate(value) {
  const date = parseProjectDate(value)
  return date ? new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(date) : ''
}

onMounted(async () => {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}data.json`)
    if (!response.ok) {
      throw new Error('No se pudo cargar data.json')
    }

    const data = await response.json()
    projects.value = Array.isArray(data.projects)
      ? data.projects.filter((project) => project && typeof project.description === 'string')
      : []
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
})
</script>
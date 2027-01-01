<template>
  <section class="position-relative overflow-hidden">
    <img
      :src="`${baseUrl}header.webp`"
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
          <img
            :src="`${baseUrl}logo_horizontal.png`"
            alt=""
            aria-hidden="true"
            width="928"
            height="495"
            class="img-fluid mb-3"
          />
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

      <p v-if="projects.length === 0" class="text-body-secondary">
        Aún no hay proyectos publicados.
      </p>

      <div v-else class="row g-4">
        <div v-for="project in sortedProjects" :key="project.id" class="col-12 col-md-6 col-lg-4">
          <article class="card h-100">
            <div v-if="project.image" class="ratio ratio-4x3 card-img-top overflow-hidden">
              <img
                :src="project.image"
                :alt="project.name"
                :width="project.imageWidth"
                :height="project.imageHeight"
                loading="lazy"
                decoding="async"
                class="object-fit-cover"
              />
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
import { computed, reactive } from 'vue'
import InstagramIcon from '../components/InstagramIcon.vue'
import projectData from '../data/projects.json'
import { useSeo } from '../seo.js'
import { instagramUrl } from '../social.js'

useSeo({
  title: 'MAKERS Toledo · Asociación maker sin ánimo de lucro en Toledo',
  description:
    'Asociación sin ánimo de lucro de Toledo que fomenta la cultura maker, la creatividad y la experimentación con talleres y proyectos colaborativos abiertos a todos.',
})

const baseUrl = import.meta.env.BASE_URL
const projects = Array.isArray(projectData.projects)
  ? projectData.projects.filter((project) => project && typeof project.description === 'string')
  : []
const expandedProjects = reactive(new Set())
const sortedProjects = computed(() =>
  [...projects].sort((first, second) => {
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

</script>
<template>
  <div>
    <section class="position-relative overflow-hidden mb-5" aria-labelledby="about-title">
      <img
        :src="`${baseUrl}header.webp`"
        alt=""
        aria-hidden="true"
        class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        style="filter: blur(6px); transform: scale(1.1)"
      />
      <div class="position-absolute top-0 start-0 w-100 h-100 bg-white bg-opacity-50"></div>
      <div class="container position-relative py-5 text-center">
        <h1 id="about-title" class="display-3 fw-bold mb-3">Quiénes somos</h1>
        <p class="lead mb-0 mx-auto" style="max-width: 46rem">
          MAKERS Toledo es una asociación sin ánimo de lucro que fomenta la cultura maker, la
          creatividad y la experimentación.
        </p>
      </div>
    </section>

    <div class="container">
      <section class="row g-4 mb-5" aria-label="Nuestra misión y visión">
        <div class="col-12 col-lg-6">
          <article class="card h-100 border-0 border-top border-4 border-primary shadow-sm">
            <div class="card-body p-4 p-xl-5">
              <p class="small text-uppercase fw-bold text-primary mb-2">Lo que nos mueve</p>
              <h2 id="mission-heading" class="h3 mb-4">Nuestra misión</h2>
              <p class="fs-5 fw-semibold">{{ mission.lead }}</p>
              <p v-for="paragraph in mission.paragraphs" :key="paragraph" class="mb-3">
                {{ paragraph }}
              </p>
            </div>
          </article>
        </div>
        <div class="col-12 col-lg-6">
          <article class="card h-100 border-0 border-top border-4 border-accent shadow-sm">
            <div class="card-body p-4 p-xl-5">
              <p class="small text-uppercase fw-bold text-accent mb-2">Hacia dónde vamos</p>
              <h2 id="vision-heading" class="h3 mb-4">Nuestra visión</h2>
              <p class="fs-5 fw-semibold">{{ vision.lead }}</p>
              <p v-for="paragraph in vision.paragraphs" :key="paragraph" class="mb-3">
                {{ paragraph }}
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>

    <section class="bg-body-tertiary py-5" aria-labelledby="values-heading">
      <div class="container">
        <div class="text-center mb-4">
          <p class="text-uppercase fw-semibold text-secondary mb-2">Lo que compartimos</p>
          <h2 id="values-heading" class="display-6 fw-bold mb-0">Nuestros valores</h2>
        </div>
        <div class="row g-4">
          <div v-for="(value, index) in values" :key="value.title" class="col-12 col-md-6 col-lg-4">
            <article class="card h-100 border-0 shadow-sm">
              <div class="card-body p-4">
                <div class="d-flex align-items-center gap-3 mb-3">
                  <span
                    class="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 fw-bold text-bg-primary"
                    style="width: 3rem; height: 3rem"
                    aria-hidden="true"
                  >
                    {{ index + 1 }}
                  </span>
                  <h3 class="card-title h5 mb-0">{{ value.title }}</h3>
                </div>
                <p class="card-text mb-0">{{ value.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="container py-5 text-center" aria-label="Descubre nuestros proyectos y redes sociales">
      <div class="d-flex flex-wrap justify-content-center gap-3">
        <RouterLink :to="{ name: 'home' }" class="btn btn-primary btn-lg">
          Conoce nuestros proyectos
        </RouterLink>
        <a
          class="btn btn-outline-secondary btn-lg d-inline-flex align-items-center gap-2"
          :href="instagramUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon />
          Síguenos en Instagram
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import InstagramIcon from '../components/InstagramIcon.vue'
import { useSeo } from '../seo.js'
import { instagramUrl } from '../social.js'

useSeo({
  title: 'Quiénes somos · MAKERS Toledo',
  description:
    'Conoce la misión, visión y valores de MAKERS Toledo: cultura maker, conocimiento abierto, colaboración, sostenibilidad e inclusión al servicio de la comunidad.',
  path: '/quienes-somos',
})

const baseUrl = import.meta.env.BASE_URL

const mission = {
  lead:
    'Fomentar la cultura maker, la creatividad y la experimentación como herramientas de aprendizaje, colaboración y transformación social.',
  paragraphs: [
    'En MAKERS Toledo promovemos el acceso abierto al conocimiento, la tecnología y los recursos compartidos, creando oportunidades para que las personas puedan aprender, desarrollar sus ideas y llevar a cabo proyectos de forma colaborativa.',
    'Como asociación sin ánimo de lucro, ponemos nuestras actividades y recursos al servicio de la comunidad, impulsando iniciativas educativas, culturales, sociales y medioambientales que contribuyan al bien común.',
  ],
}

const vision = {
  lead:
    'Ser una comunidad abierta, diversa y colaborativa que impulse la creatividad, el conocimiento compartido y la innovación al servicio de las personas.',
  paragraphs: [
    'Queremos contribuir a una sociedad más participativa, sostenible y solidaria, en la que cualquier persona tenga la oportunidad de aprender, experimentar, crear y compartir, independientemente de sus conocimientos o circunstancias.',
    'Aspiramos a conectar personas, colectivos y organizaciones para desarrollar proyectos que aprovechen el potencial de la cultura maker y la tecnología para mejorar nuestro entorno.',
  ],
}

const values = [
  {
    title: 'Cultura maker y creatividad',
    description:
      'Creemos en aprender haciendo, experimentar, construir y encontrar soluciones creativas a los retos que nos rodean. Promovemos el DIY (hazlo tú mismo) y el DIWO (hazlo con otros) como formas de aprendizaje y desarrollo personal y colectivo.',
  },
  {
    title: 'Conocimiento abierto y compartido',
    description:
      'Defendemos el acceso libre al conocimiento, la tecnología y la innovación. Apostamos por compartir experiencias, habilidades y resultados, utilizando licencias libres siempre que sea posible.',
  },
  {
    title: 'Colaboración y comunidad',
    description:
      'Creemos en la fuerza del trabajo colectivo, el intercambio de conocimientos y el apoyo mutuo. Fomentamos la cooperación entre personas, asociaciones, instituciones y otros colectivos.',
  },
  {
    title: 'Compromiso social y bien común',
    description:
      'Orientamos nuestra actividad a generar un impacto positivo en la sociedad, apoyando proyectos educativos, culturales, sociales y comunitarios. Entendemos la creatividad y la tecnología como herramientas para mejorar nuestro entorno y contribuir al bienestar colectivo.',
  },
  {
    title: 'Sin ánimo de lucro',
    description:
      'Somos una asociación sin ánimo de lucro. Los recursos y posibles beneficios obtenidos se destinan íntegramente al cumplimiento de nuestros fines y al desarrollo de nuevas actividades e iniciativas, sin reparto de beneficios entre las personas asociadas.',
  },
  {
    title: 'Inclusión, diversidad e igualdad',
    description:
      'Trabajamos para construir un espacio abierto, seguro y respetuoso, donde todas las personas puedan participar y aportar, sin discriminación por sus circunstancias personales o sociales.',
  },
  {
    title: 'Sostenibilidad y economía circular',
    description:
      'Promovemos el uso responsable de los recursos, la reutilización, la reparación y el reciclaje. Apostamos por una tecnología y una innovación respetuosas con el medioambiente y comprometidas con la sostenibilidad.',
  },
  {
    title: 'Ética y responsabilidad',
    description:
      'Defendemos un uso consciente y responsable de la tecnología, basado en el respeto a las personas, los animales y el entorno. Fomentamos la convivencia, la honestidad y la responsabilidad en todas nuestras actividades.',
  },
  {
    title: 'Aprendizaje y experimentación',
    description:
      'Entendemos el error como parte del aprendizaje y la curiosidad como motor del conocimiento. Promovemos un entorno donde probar, equivocarse, compartir y seguir aprendiendo sea parte fundamental de nuestra actividad.',
  },
]
</script>

import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/quienes-somos',
    name: 'about',
    component: AboutView,
  },
  {
    path: '/404',
    name: 'not-found',
    component: NotFoundView,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found-catchall',
    component: NotFoundView,
  },
]

export function scrollBehavior() {
  return { top: 0 }
}
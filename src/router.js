import { createRouter, createWebHistory } from 'vue-router'
import StokPage from './pages/StokPage.vue'
import TrackingPage from './pages/TrackingPage.vue'

const routes = [
  { path: '/', redirect: '/stok' },
  { path: '/stok', component: StokPage },
  { path: '/tracking', component: TrackingPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

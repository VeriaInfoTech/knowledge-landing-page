import { createRouter, createWebHistory } from 'vue-router'
import Landing from '@/views/Landing.vue'
import SupplierRegister from '@/views/SupplierRegister.vue'

const routes = [
  { path: '/', name: 'landing', component: Landing },
  { path: '/register', name: 'supplier-register', component: SupplierRegister },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

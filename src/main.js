import { createApp } from 'vue'
import Vue3Toastify from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'
import App from './App.vue'
import router from './router'
import './assets/css/app.css'

const app = createApp(App)
app.use(router)
app.use(Vue3Toastify, { autoClose: 4000, position: 'top-center' })
app.mount('#app')

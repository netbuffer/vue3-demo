import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import QrcodeGenerator from '../views/QrcodeGenerator.vue'
import HelloWorld from '../views/HelloWorld.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/qrcode',
    name: 'QrcodeGenerator',
    component: QrcodeGenerator
  },
  {
    path: '/helloworld',
    name: 'HelloWorld',
    component: HelloWorld
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

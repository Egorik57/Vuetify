// src/router.js
import { createRouter, createWebHistory } from 'vue-router'

// Компоненты-страницы
import Home from './views/Home.vue'
import TaskDetail from './views/TaskDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/task/:id', name: 'TaskDetail', component: TaskDetail }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
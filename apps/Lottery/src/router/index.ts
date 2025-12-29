import {
  createRouter,
  createWebHistory,
  RouteRecordRaw,
} from 'vue-router'

import beforeEach from './guard/beforeEach'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Choose',
    component: () => import('@/views/Choose/index.vue'),
    meta: {
      keepAlive: false
    }
  },
  {
    path: '/choose',
    name: 'Choose',
    component: () => import('@/views/Choose/index.vue'),
    meta: {
      keepAlive: false
    }
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home/index.vue'),
    meta: {
      keepAlive: false
    }
  },
  {
    path: '/:catchAll(.*)',
    component: () => import('@/views/Choose/index.vue'),
    meta: {
      keepAlive: false
    }
  },
]

const router = createRouter({
  history: createWebHistory('lottery'),
  routes,
})

router.beforeEach(beforeEach)

export default router

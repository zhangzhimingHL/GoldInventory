import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home/index.vue')
    },
    {
      path: '/spec',
      name: 'spec',
      component: () => import('../views/Spec/index.vue')
    },
    {
      path: '/spec-add',
      name: 'spec-add',
      component: () => import('../views/SpecAdd/index.vue')
    },
    {
      path: '/customer',
      name: 'customer',
      component: () => import('../views/Customer/index.vue')
    },
    {
      path: '/customer-add',
      name: 'customer-add',
      component: () => import('../views/CustomerAdd/index.vue')
    },
    {
      path: '/inventory',
      name: 'inventory',
      component: () => import('../views/Inventory/index.vue')
    },
    {
      path: '/trade',
      name: 'trade',
      component: () => import('../views/Trade/index.vue')
    },
    {
      path: '/trade-add',
      name: 'trade-add',
      component: () => import('../views/TradeAdd/index.vue')
    },
    {
      path: '/trade-detail',
      name: 'trade-detail',
      component: () => import('../views/TradeDetail/index.vue')
    }
  ],
})

export default router

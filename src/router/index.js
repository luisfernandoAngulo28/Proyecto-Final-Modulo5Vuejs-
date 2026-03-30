import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/LoginView.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/',
      name: 'Dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          name: 'Home',
          component: () => import('../views/HomeView.vue'),
        },
        {
          path: 'productos',
          name: 'Products',
          component: () => import('../views/ProductsView.vue'),
        },
        {
          path: 'categorias',
          name: 'Categories',
          component: () => import('../views/CategoriesView.vue'),
        },
        {
          path: 'proveedores',
          name: 'Suppliers',
          component: () => import('../views/SuppliersView.vue'),
        },
        {
          path: 'movimientos',
          name: 'Movements',
          component: () => import('../views/MovementsView.vue'),
        },
      ],
    },
  ],
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isAuthenticated()) {
    next('/login');
  } else if (to.path === '/login' && authStore.isAuthenticated()) {
    next('/');
  } else {
    next();
  }
});

export default router;

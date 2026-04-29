import { useUserStore } from '@/stores/user'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/registration',
      component: () => import('../views/RegistrationView.vue'),
    },

    {
      path: '/post/:id',
      component: () => import('../views/PostView.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
    },
    {
      path: '/404',
      component: () => import('../views/NotFoundView.vue'),
    },
    {
      path: '/403',
      component: () => import('../views/ForbiddenView.vue'),
    },

    //Защищенные марщруты
    {
      path: '/post',
      component: () => import('../views/NewPostView.vue'),
      meta: {
        //requireAuth: true,
        requireAdmin: true,
      },
    },
    {
      path: '/users',
      component: () => import('../views/UsersView.vue'),
      meta: {
        requireAdmin: true,
      },
    },
  ],
})

router.beforeEach((to, from) => {
  const userStore = useUserStore()
  if (to.meta.requireAuth) {
    if (userStore.isAuth) {
      return true
    } else {
      return '/login'
    }
  } else {
    return true
  }
})

export default router

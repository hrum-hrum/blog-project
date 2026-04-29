<script setup>
import { useRoute, useRouter } from 'vue-router'


import LayoutContainer from './LayoutContainer.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faBackward,
  faCode,
  faFile,
  faUsers,
  faArrowRightFromBracket,
} from '@fortawesome/free-solid-svg-icons'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()

const logoutClick = async () => {
  const res = await userStore.logout()
  if (res && !res.error && route.meta.requireAdmin) {
    router.push('/')
  }
}
</script>

<template>
  <LayoutContainer>
    <div class="flex justify-between py-4">
      <div>
        <RouterLink to="/" class="hover:text-blue-500">
          <FontAwesomeIcon :icon="faCode" class="mr-2" />Блог веб-разработчика
        </RouterLink>
      </div>
      <div>
        <p>Веб-технологии</p>
        <p>Написание кода</p>
        <p>Разбор ошибок</p>
      </div>
      <div>
        <div class="mb-3">
          <RouterLink
            v-if="!userStore.isAuth"
            to="/login"
            class="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-700"
          >
            Войти
          </RouterLink>
          <div v-else class="text-right">
            <span>{{ userStore.user.login }}</span>
            &nbsp;| &nbsp;
            <button class="cursor-pointer hover:text-blue-500" @click="logoutClick">
              <FontAwesomeIcon :icon="faArrowRightFromBracket" />
            </button>
          </div>
        </div>
        <p>
          <a
            href="#"
            @click.prevent="$router.go(-1)"
            aria-label="Назад"
            class="hover:text-blue-500"
          >
            <FontAwesomeIcon :icon="faBackward" />
          </a>
          &nbsp;
          <RouterLink
            v-if="userStore.isAuth && userStore.isAdmin"
            to="/post"
            aria-label="Новая статья"
            class="hover:text-blue-500"
          >
            <FontAwesomeIcon :icon="faFile" />
          </RouterLink>
          &nbsp;
          <RouterLink
            v-if="userStore.isAuth && userStore.isAdmin"
            to="/users"
            aria-label="Пользователи"
            class="hover:text-blue-500"
          >
            <FontAwesomeIcon :icon="faUsers" />
          </RouterLink>
        </p>
      </div>
    </div>
  </LayoutContainer>
</template>

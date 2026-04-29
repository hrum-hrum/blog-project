import { computed, ref } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'
import ROLES from '@/constants/roles'

export const useUserStore = defineStore('user', () => {
  const initUser = {
    id: '',
    login: '',
    roleId: null,
    registeredAt: '',
  }

  const user = ref(initUser)

  const isAuth = computed(() => !!user.value.id)

  const isAdmin = computed(() => user.value.id && user.value.roleId === ROLES.ADMIN)

  const isModerator = computed(() => user.value.id && user.value.roleId === ROLES.MODERATOR)

  const register = async (login, password) => {
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          login,
          password,
        }),
      })

      if (!res.ok) {
        throw new Error('Ошибка регистрации пользователя')
      }

      const data = await res.json()
      return data
    } catch (error) {
      console.error(error)
    }
  }

  const login = async (login, password) => {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          login,
          password,
        }),
      })

      if (!res.ok) {
        throw new Error('Ошибка авторизации пользователя')
      }

      const data = await res.json()
      return data
    } catch (error) {
      console.error(error)
    }
  }

  const logout = async () => {
    try {
      const res = await fetch('/api/logout', {
        method: 'POST',
      })

      if (!res.ok) {
        throw new Error('Ошибка логаута пользователя')
      }

      const data = await res.json()
      if (!data.error) {
        user.value = initUser
      }
      return data
    } catch (error) {
      console.error(error)
    }
  }

  return { user, isAuth, isAdmin, isModerator, register, login, logout }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot))
}

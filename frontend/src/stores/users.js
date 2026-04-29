import { ref } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'

export const useUsersStore = defineStore('users', () => {
  const users = ref([])
  const error = ref('')

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users')

      if (!res.ok) {
        throw new Error('Ошибка запроса данных пользователей')
      }
      const data = await res.json()
      return data
    } catch (error) {
      console.error('Ошибка получения пользователей', error)
    }
  }

  const deleteUser = async (userId) => {
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: 'DELETE',
      })

      if (!res.ok) {
        throw new Error('Ошибка удаления пользователя')
      }

      const data = await res.json()
      return data
    } catch (error) {
      console.error('Ошибка удаления пользователя', error)
    }
  }

  const changeUserRole = async (userId, userRole) => {
    error.value = ''
    try {
      const res = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          roleId: userRole,
        }),
      })

      if (!res.ok) {
        throw new Error('Ошибка запроса редактирования пользователя')
      }

      const data = await res.json()
      return data
    } catch (e) {
      error.value = 'Ошибка запроса редактирования пользователя'
      console.error(error.value, e)
    }
  }

  return { error, users, fetchUsers, deleteUser, changeUserRole }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUsersStore, import.meta.hot))
}

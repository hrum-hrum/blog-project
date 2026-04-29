import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref } from 'vue'

export const useRolesStore = defineStore('roles', () => {
  const roles = ref([])

  const fetchRoles = async () => {
    try {
      const res = await fetch('/api/users/roles')

      if (!res.ok) {
        throw new Error('Ошибка запроса списка ролей')
      }
      const data = await res.json()
      return data
    } catch (error) {
      console.error('Ошибка получения списка ролей', error)
    }
  }

  return { roles, fetchRoles }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useRolesStore, import.meta.hot))
}

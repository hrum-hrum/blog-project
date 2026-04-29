<script setup>
import { ref, onBeforeMount } from 'vue'
import { useUsersStore } from '@/stores/users'
import LayoutContainer from '@/components/layout/LayoutContainer.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFloppyDisk, faTrash } from '@fortawesome/free-solid-svg-icons'
import MessageBoxBase from '@/components/base/MessageBoxBase.vue'
import { formatDate } from '../../utils/dateFormatter'
import { useRolesStore } from '@/stores/roles'
import { Field } from 'vee-validate'

const usersStore = useUsersStore()
const rolesStore = useRolesStore()

const errorMessage = ref('')
const users = ref([])

const userMessage = ref({})
const userMessageType = ref({})

const deleteUserHandler = async (userId) => {
  const res = await usersStore.deleteUser(userId)
  if (!res || res.error) {
    errorMessage.value = res?.error ?? 'Ошибка загрузки данных'
    console.log(errorMessage.value)
  } else {
    usersStore.users = usersStore.users.filter((u) => u.id !== userId)
    users.value = users.value.filter((u) => u.id !== userId)
  }
}

const userRoleChangeHandler = async (user) => {
  const storedUser = usersStore.users.find((u) => u.id === user.id)

  if (user.roleId === storedUser.roleId) {
    return
  }

  const res = await usersStore.changeUserRole(user.id, user.roleId)
  if (usersStore.error || res?.error) {
    errorMessage.value = usersStore.error ?? res?.error ?? 'Ошибка загрузки данных'
    console.log(errorMessage.value)
    user.roleId = storedUser.roleId
    userMessage.value[user.id] = 'Ошибка'
    userMessageType.value[user.id] = 'error'
  } else {
    storedUser.roleId = user.roleId
    userMessage.value[user.id] = 'Обновлено'
    userMessageType.value[user.id] = 'success'
  }
  setTimeout(() => {
    userMessage.value[user.id] = ''
    userMessageType.value[user.id] = ''
  }, 2000)
}

onBeforeMount(async () => {
  // const res = await usersStore.fetchUsers()
  // const res = await rolesStore.fetchRoles()

  Promise.all([await rolesStore.fetchRoles(), await usersStore.fetchUsers()]).then(
    ([rolesRes, usersRes]) => {
      if (!rolesRes || rolesRes.error || !usersRes || usersRes.error) {
        errorMessage.value = rolesRes?.error || usersRes?.error || 'Ошибка загрузки данных'
        console.error(errorMessage.value)
      } else {
        usersStore.users = JSON.parse(JSON.stringify(usersRes.data))
        rolesStore.roles = rolesRes.data
        users.value = JSON.parse(JSON.stringify(usersRes.data))
      }
    },
  )
})
</script>

<template>
  <LayoutContainer>
    <h1 class="my-8 text-center text-3xl font-bold">Пользователи</h1>
    <div class="mb-10 rounded-md bg-white p-8 shadow-md">
      <MessageBoxBase type="error">{{ errorMessage }}</MessageBoxBase>
      <div v-if="users?.length">
        <div class="grid min-w-full grid-cols-4 font-bold">
          <div class="p-2 text-center">Логин</div>
          <div class="p-2 text-center">Дата регистрации</div>
          <div class="p-2 text-center">Роль</div>
          <div class="p-2 text-right"></div>
        </div>
        <div v-for="user in users" :key="user.id" class="grid grid-cols-4">
          <div class="p-2 text-center">{{ user.login }}</div>
          <div class="p-2 text-center">
            {{
              formatDate(user.registeredAt, { day: 'numeric', month: 'numeric', year: 'numeric' })
            }}
          </div>
          <div class="p-2 text-center">
            <form class="flex gap-2" @submit.prevent="userRoleChangeHandler(user)">
              <Field
                as="select"
                v-model="user.roleId"
                :name="`user-${user.id}-role`"
                class="w-full rounded-md border border-gray-300 bg-white p-2"
              >
                <option
                  v-for="role in rolesStore.roles"
                  :value="role.id"
                  :key="`${user.id}-${role.id}`"
                >
                  {{ role.name }}
                </option>
              </Field>
              <button
                type="submit"
                class="cursor-pointer rounded-md bg-blue-500 px-3 py-2 text-white hover:bg-blue-700 hover:text-white"
              >
                <FontAwesomeIcon :icon="faFloppyDisk" />
              </button>
              <MessageBoxBase v-if="userMessage[user.id]" :type="userMessageType[user.id]">{{
                userMessage[user.id]
              }}</MessageBoxBase>
            </form>
          </div>
          <div class="p-2 text-right">
            <button
              class="cursor-pointer text-red-500 hover:text-red-700"
              @click="deleteUserHandler(user.id)"
            >
              <FontAwesomeIcon :icon="faTrash" />&nbsp;Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
  </LayoutContainer>
</template>

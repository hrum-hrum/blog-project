<script setup>
import { ref } from 'vue'
import { Form, Field } from 'vee-validate'
import * as yup from 'yup'

import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

import ButtonBase from '@/components/base/ButtonBase.vue'
import InputBase from '@/components/base/InputBase.vue'
import InputErrorBase from '@/components/base/InputErrorBase.vue'
import LabelBase from '@/components/base/LabelBase.vue'
import MessageBoxBase from '@/components/base/MessageBoxBase.vue'

const userStore = useUserStore()
const router = useRouter()

const errorMessage = ref('')

const schema = yup.object({
  login: yup.string().required('Логин обязателен').min(3, 'Логин должен быть не менеее 3 символов'),
  password: yup
    .string()
    .required('Пароль обязателен')
    .min(6, 'Логин должен быть не менеее 6 символов'),
})

const formSubmit = async (formData) => {
  errorMessage.value = ''
  const data = await userStore.login(formData.login, formData.password)
  console.log(data)

  if (!data || data.error) {
    errorMessage.value = 'Ошибка авторизации'
  } else {
    userStore.user = data.data
    router.push('/')
  }
}
</script>

<template>
  <div class="py-8">
    <h1 class="my-4 text-center text-2xl font-bold">Авторизация</h1>

    <Form
      :validation-schema="schema"
      class="mx-auto flex w-full max-w-sm flex-col gap-4 rounded-md bg-white p-6 shadow-md"
      @submit="formSubmit"
    >
      <div class="flex flex-col">
        <LabelBase for="loginInput">Логин</LabelBase>
        <!-- <InputBase name="login" type="text" /> -->
        <Field
          name="login"
          type="text"
          class="w-full rounded-md border border-gray-300 bg-white p-2"
        ></Field>
        <InputErrorBase name="login" />
      </div>
      <div class="flex flex-col">
        <LabelBase for="passwordInput">Пароль</LabelBase>
        <InputBase id="passwordInput" name="password" type="password" />
        <InputErrorBase name="password" />
      </div>
      <div>
        <ButtonBase type="submit" class="w-full"> Войти </ButtonBase>
      </div>
      <p class="text-center text-gray-500">
        Нет логина?
        <RouterLink to="/registration" class="text-blue-500 hover:text-blue-700 hover:underline"
          >Зарегистрироваться</RouterLink
        >
      </p>

      <MessageBoxBase type="error">{{ errorMessage }}</MessageBoxBase>
    </Form>
  </div>
</template>

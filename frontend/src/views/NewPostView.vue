<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/post'
import { Form } from 'vee-validate'
import * as yup from 'yup'
import LabelBase from '@/components/base/LabelBase.vue'
import InputBase from '@/components/base/InputBase.vue'
import InputErrorBase from '@/components/base/InputErrorBase.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFloppyDisk, faArrowRotateLeft } from '@fortawesome/free-solid-svg-icons'

const router = useRouter()
const postStore = usePostStore()

const post = ref({})

const addPost = async (formData) => {
  console.log(formData)
  const newPost = {
    title: formData.title,
    content: formData.content,
    imageUrl: formData.imageUrl,
  }
  const res = await postStore.addPost(post.value)
  if (res?.data?.id) {
    router.push(`/post/${res.data.id}`)
  }
}
const goBack = () => {
  router.push('/')
}

const schema = yup.object({
  title: yup
    .string()
    .required('Заголовок обязателен')
    .min(3, 'Логин должен быть не менеее 3 символов'),
  imageUrl: yup.string(),
  content: yup.string(),
})
</script>
<template>
  <Form
    :validation-schema="schema"
    @submit="addPost"
    class="my-8 flex flex-col gap-4 rounded-md bg-white p-8 shadow-md"
  >
    <div class="mb-4 flex justify-between gap-4">
      <h2 class="text-2xl font-bold">Новая статья</h2>
      <div class="flex items-start gap-4 text-xl">
        <button
          type="button"
          class="cursor-pointer hover:text-blue-500"
          aria-label="Вернуться назад"
          @click="goBack"
        >
          <FontAwesomeIcon :icon="faArrowRotateLeft" />
        </button>
        <button class="cursor-pointer hover:text-blue-500" aria-label="Сохранить" type="submit">
          <FontAwesomeIcon :icon="faFloppyDisk" />
        </button>
      </div>
    </div>

    <div>
      <LabelBase for="titleInput">Заголовок</LabelBase>
      <InputBase name="title" type="text" id="titleInput" v-model="post.title" />
      <InputErrorBase name="title" />
    </div>
    <div>
      <LabelBase for="imgUrlInput">Ссылка (или путь) к картинке</LabelBase>
      <InputBase name="imageUrl" type="text" id="imgUrlInput" v-model="post.imageUrl" />
      <InputErrorBase name="imageUrl" />
    </div>
    <div>
      <LabelBase for="contentInput">Текст статьи</LabelBase>
      <InputBase name="content" as="textarea" id="contentInput" rows="20" v-model="post.content" />
      <InputErrorBase name="content" />
    </div>
  </Form>
</template>

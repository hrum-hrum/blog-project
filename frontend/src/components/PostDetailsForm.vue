<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePostStore } from '@/stores/post'
import { useModalStore } from '@/stores/modal'
import { Form } from 'vee-validate'
import * as yup from 'yup'
import LabelBase from './base/LabelBase.vue'
import InputBase from './base/InputBase.vue'
import InputErrorBase from './base/InputErrorBase.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faFloppyDisk, faTrash, faArrowRotateLeft } from '@fortawesome/free-solid-svg-icons'

const router = useRouter()
const postStore = usePostStore()
const modalStore = useModalStore()

const post = ref({ ...postStore.post })

const updatePost = async (form) => {
  console.log(form)
  const res = await postStore.updatePost(post.value)
  if (res) {
    postStore.editMode = false
  }
}
const deletePost = async () => {
  modalStore.open('Вы уверены, что хотите удалить статью?', async () => {
    const res = await postStore.deletePost()
    if (res) {
      router.push('/')
    }
  })
}

const toggleEditMode = () => {
  postStore.editMode = false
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
    @submit="updatePost"
    class="my-8 flex flex-col gap-4 rounded-md bg-white p-8 shadow-md"
  >
    <div class="mb-4 flex justify-between gap-4">
      <h2 class="text-2xl font-bold">Редактирование статьи</h2>
      <div class="flex items-start gap-4 text-xl">
        <button
          type="button"
          class="cursor-pointer hover:text-blue-500"
          aria-label="Вернуться назад"
          @click="toggleEditMode"
        >
          <FontAwesomeIcon :icon="faArrowRotateLeft" />
        </button>
        <button class="cursor-pointer hover:text-blue-500" aria-label="Сохранить" type="submit">
          <FontAwesomeIcon :icon="faFloppyDisk" />
        </button>
        <button
          class="cursor-pointer hover:text-red-500"
          aria-label="Удалить"
          type="button"
          @click="deletePost"
        >
          <FontAwesomeIcon :icon="faTrash" />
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

<script setup>
import { usePostStore } from '@/stores/post'
import { useUserStore } from '@/stores/user'
import { useModalStore } from '@/stores/modal'
import { formatDate } from '../../utils/dateFormatter'
import { faCalendar, faPenToSquare, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { useRouter } from 'vue-router'

const dateOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
}
const router = useRouter()
const postStore = usePostStore()
const userStore = useUserStore()
const modalStore = useModalStore()

const toggleEditMode = () => {
  postStore.editMode = true
}

const deletePost = async () => {
  modalStore.open('Вы уверены, что хотите удалить статью?', async () => {
    const res = await postStore.deletePost()
    if (res) {
      router.push('/')
    }
  })
}
</script>
<template>
  <div class="mb-8 rounded-md bg-white p-8 shadow-md">
    <div class="mb-4">
      <!-- <img src="https://picsum.photos/900/400" alt="" class="h-64 w-full rounded-md object-cover" /> -->
      <img :src="postStore.post.imageUrl" alt="" class="h-64 w-full rounded-md object-cover" />
    </div>
    <p class="flex items-baseline gap-1 text-gray-600">
      <FontAwesomeIcon :icon="faCalendar" />
      <time :datetime="postStore.post.publishedAt">{{
        formatDate(postStore.post.publishedAt, dateOptions)
      }}</time>
    </p>
    <div class="mb-4 flex justify-between gap-4">
      <h1 class="text-3xl font-bold">{{ postStore.post.title }}</h1>
      <div v-if="userStore.isAdmin" class="flex items-start gap-4 text-xl">
        <button
          class="cursor-pointer hover:text-blue-500"
          aria-label="Редактировать"
          @click="toggleEditMode"
        >
          <FontAwesomeIcon :icon="faPenToSquare" />
        </button>
        <button class="cursor-pointer hover:text-red-500" aria-label="Удалить" @click="deletePost">
          <FontAwesomeIcon :icon="faTrash" />
        </button>
      </div>
    </div>
    <div class="whitespace-pre-wrap">
      {{ postStore.post.content }}
    </div>
  </div>
</template>

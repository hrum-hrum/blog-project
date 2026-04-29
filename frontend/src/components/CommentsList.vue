<script setup>
import { faTrash, faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { formatDate } from '../../utils/dateFormatter'
import { usePostStore } from '@/stores/post'
import { useUserStore } from '@/stores/user'
import { useModalStore } from '@/stores/modal'
import { ref } from 'vue'

const dateOptions = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
}
const postStore = usePostStore()
const userStore = useUserStore()
const modalStore = useModalStore()

const errorMessage = ref('')

const deleteComment = async (id) => {
  modalStore.open('Вы уверены, что хотите удалить комментарий?', async () => {
    errorMessage.value = ''
    const res = await postStore.deleteComment(id)
    if (!res) {
      errorMessage.value = 'Ошибка удаления комментария'
    }
  })
}
</script>
<template>
  <ul>
    <li
      v-for="comment in postStore.post.comments"
      :key="comment.id"
      class="mb-4 rounded-md bg-white p-4"
    >
      <div class="mb-2 flex justify-between gap-4">
        <span class="flex items-baseline gap-1">
          <FontAwesomeIcon :icon="faUser" /> <span class="font-bold">{{ comment.author }}</span>
        </span>
        <button
          v-if="userStore.isAdmin || userStore.isModerator"
          class="cursor-pointer text-red-500 hover:text-red-700"
          @click="deleteComment(comment.id)"
        >
          <FontAwesomeIcon :icon="faTrash" /> Удалить
        </button>
      </div>
      <p class="mb-2 text-sm text-gray-600">
        <time :datetime="comment.publishedAt">{{
          formatDate(comment.publishedAt, dateOptions)
        }}</time>
      </p>
      <div class="mb-2 whitespace-pre-wrap">
        <p>{{ comment.content }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
import { usePostStore } from '@/stores/post'
import ButtonBase from './base/ButtonBase.vue'
import InputBase from './base/InputBase.vue'
import LabelBase from './base/LabelBase.vue'

const postStore = usePostStore()
const newComment = ref('')
const errorMessage = ref('')

const formSubmit = async () => {
  errorMessage.value = ''
  if (!newComment.value.trim()) {
    errorMessage.value = 'Комментарий не может быть пустым'
    return
  }
  const res = await postStore.addComment(newComment.value)
  if (!res) {
    errorMessage.value = 'Ошибка добавления комментария'
  } else {
    newComment.value = ''
  }
}
</script>
<template>
  <form class="mb-8 rounded-md bg-white p-4" @submit.prevent="formSubmit">
    <div class="mb-4 flex flex-col">
      <LabelBase for="commentInput" class="text-gray-600">Ваш комментарий</LabelBase>
      <InputBase as="textarea" name="newComment" v-model="newComment" id="commentInput" rows="5" />
    </div>
    <div class="flex flex-row justify-between gap-4">
      <div v-if="errorMessage" class="text-red-500">{{ errorMessage }}</div>

      <ButtonBase type="submit" class="ml-auto w-xs">Отправить</ButtonBase>
    </div>
  </form>
</template>

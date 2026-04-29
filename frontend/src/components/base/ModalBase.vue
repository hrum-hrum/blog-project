<script setup lang="ts">
import { useModalStore } from '@/stores/modal'
import ButtonBase from './ButtonBase.vue'
const modalStore = useModalStore()
</script>

<template>
  <div v-show="modalStore.isVisible" class="fixed top-0 right-0 bottom-0 left-0 z-50">
    <div id="overlay" class="fixed top-0 right-0 bottom-0 left-0 bg-black opacity-30"></div>
    <div class="relative mx-auto mt-50 flex w-lg flex-col rounded-md bg-white p-8">
      <p class="my-8 text-center">{{ modalStore.message }}</p>
      <div class="flex grow-0 justify-end gap-2">
        <ButtonBase
          type="button"
          class="cursor-pointer rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-700"
          @click="modalStore.confirm"
        >
          Да
        </ButtonBase>
        <button
          type="button"
          class="cursor-pounter rounded-md bg-gray-200 px-4 py-2 hover:bg-gray-300"
          @click="modalStore.close"
        >
          Отмена
        </button>
      </div>
    </div>
  </div>
</template>

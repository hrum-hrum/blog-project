<script setup>
const activeLink = 'underline hover:text-blue-500 cursor-pointer'
const disabledLink = 'text-gray-400'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
  },
  totalPage: {
    type: Number,
    required: true,
  },
  onPageChange: {
    type: Function,
    required: true,
  },
})

const goToPage = (page) => {
  //console.log(page)
  props.onPageChange({ page })
}
</script>

<template>
  <ul class="flex w-full items-center justify-center gap-4 py-8 pb-12">
    <li>
      <button
        @click="goToPage(1)"
        :disabled="currentPage === 1"
        :class="currentPage === 1 ? disabledLink : activeLink"
      >
        В начало
      </button>
    </li>
    <li>
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        :class="currentPage === 1 ? disabledLink : activeLink"
      >
        Предыдущая
      </button>
    </li>
    <li>{{ currentPage }}</li>
    <li>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPage"
        :class="currentPage === totalPage ? disabledLink : activeLink"
      >
        Следующая
      </button>
    </li>
    <li>
      <button
        @click="goToPage(totalPage)"
        :disabled="currentPage === totalPage"
        :class="currentPage === totalPage ? disabledLink : activeLink"
      >
        В конец
      </button>
    </li>
  </ul>
</template>

<script setup>
import { ref, watch } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import ButtonBase from './ButtonBase.vue'

let debouncedTimer
const searchText = ref('')

const props = defineProps({
  onSearch: {
    type: Function,
    required: true,
  },
})

const searchSubmitHandler = () => {
  clearTimeout(debouncedTimer)
  props.onSearch({ search: searchText.value })
}

const debouncedSearch = (query) => {
  clearTimeout(debouncedTimer)

  debouncedTimer = setTimeout(() => {
    props.onSearch({ search: query })
  }, 2000)
}

watch(searchText, (newQuery) => {
  debouncedSearch(newQuery)
})
</script>

<template>
  <form @submit.prevent="searchSubmitHandler" class="relative mt-12">
    <input
      type="text"
      placeholder="Поиск по блогу"
      class="w-full rounded-md border border-gray-300 bg-white p-2 pr-20"
      v-model="searchText"
    />
    <!-- v-model не передается -->
    <ButtonBase type="submit" class="absolute top-0 right-0">
      <FontAwesomeIcon :icon="faMagnifyingGlass" />
      <span class="sr-only">найти</span>
    </ButtonBase>
  </form>
</template>

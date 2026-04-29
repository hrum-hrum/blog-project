<script setup>
import { RouterLink } from 'vue-router'
import { formatDate } from '../../utils/dateFormatter'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCalendar, faComment } from '@fortawesome/free-solid-svg-icons'

defineProps({
  id: String,
  title: String,
  content: String,
  imageUrl: String,
  publishedAt: String,
  comments: Array,
})
</script>
<template>
  <li class="flex w-full">
    <article class="flex w-full">
      <RouterLink
        :to="`/post/${id}`"
        class="flex w-full flex-col rounded-md bg-white p-4 shadow hover:shadow-2xl"
      >
        <div class="mb-4">
          <img :src="imageUrl" :alt="title" class="h-48 w-full object-cover" />
        </div>
        <h3 class="mb-2 text-xl">{{ title }}</h3>
        <div class="mt-auto flex items-center justify-between">
          <p>
            <time datetime="publishedAt">
              <FontAwesomeIcon :icon="faCalendar" />
              {{ formatDate(publishedAt) }}
            </time>
          </p>
          <p>
            <FontAwesomeIcon :icon="faComment" />
            {{ comments.length }}
            <span class="sr-only">комментариев</span>
          </p>
        </div>
      </RouterLink>
    </article>
  </li>
</template>

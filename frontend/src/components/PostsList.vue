<script setup>
import { onBeforeMount } from 'vue'
import { usePostsStore } from '@/stores/posts'
import PostsListItem from './PostListItem.vue'

const postsStore = usePostsStore()

onBeforeMount(async () => {
  await postsStore.fetchPosts()
})
</script>
<template>
  <section class="my-8">
    <h2 class="sr-only">Последние статьи</h2>
    <!-- Стиль sr-only (tailwind) для читалок скрытый -->
    <ul
      v-if="postsStore.posts.length"
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8 md:grid-cols-2 lg:grid-cols-3"
    >
      <PostsListItem v-for="post in postsStore.posts" :key="post.id" v-bind="post" />
    </ul>
    <p v-else class="text-gray-600">Ничего не нашлось</p>
  </section>
</template>

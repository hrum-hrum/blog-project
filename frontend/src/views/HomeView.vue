<script setup>
import { usePostsStore } from '@/stores/posts'

import LayoutContainer from '@/components/layout/LayoutContainer.vue'
import PaginationBase from '@/components/base/PaginationBase.vue'
import SearchBase from '@/components/base/SearchBase.vue'
import PostsList from '@/components/PostsList.vue'

const postsStore = usePostsStore()
</script>

<template>
  <!-- <h1>Главная</h1> -->
  <LayoutContainer>
    <SearchBase @search="postsStore.fetchPosts" />
    <PostsList />
    <PaginationBase
      v-if="postsStore.totalPage > 1"
      :current-page="postsStore.currentPage"
      :total-page="postsStore.totalPage"
      @page-change="postsStore.fetchPosts"
    />
  </LayoutContainer>
</template>

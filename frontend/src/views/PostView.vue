<script setup>
import LayoutContainer from '@/components/layout/LayoutContainer.vue'
import CommentsList from '@/components/CommentsList.vue'
import CommentForm from '@/components/CommentForm.vue'
import { onBeforeMount, ref } from 'vue'
import { usePostStore } from '@/stores/post'
import PostDetails from '@/components/PostDetails.vue'
import PostDetailsForm from '@/components/PostDetailsForm.vue'
import { useUserStore } from '@/stores/user'
import NotFoundView from './NotFoundView.vue'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
const postStore = usePostStore()
const userStore = useUserStore()
const notFound = ref(false)

onBeforeMount(async () => {
  try {
    await postStore.fetchPost(props.id)
    if (postStore.error) {
      notFound.value = true
    }
  } catch (error) {
    notFound.value = true
  }
})
</script>

<template>
  <NotFoundView v-if="notFound" />
  <LayoutContainer v-else class="mt-4">
    <PostDetails v-if="!postStore.editMode" />
    <PostDetailsForm v-else />
    <div v-if="!postStore.editMode && (postStore.post.comments?.length || userStore.isAuth)">
      <h2 class="mb-4 text-2xl font-bold">Комментарии</h2>
      <CommentsList />
      <CommentForm v-if="userStore.isAuth" />
    </div>
  </LayoutContainer>
</template>

import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref } from 'vue'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([])
  const currentPage = ref(1)
  const totalPage = ref(1)
  const searchQuery = ref('')
  const error = ref('')

  const fetchPosts = async (args) => {
    const { page, search } = args || {}

    // searchQuery.value = search
    // currentPage.value = page
    const isNewSearch = search !== undefined && search !== searchQuery.value
    if (isNewSearch) {
      currentPage.value = 1
      searchQuery.value = search
    } else {
      currentPage.value = page || currentPage.value
    }

    try {
      // const response = await fetch('http://localhost:3002/posts') Путь настроен в vite.config
      const response = await fetch(
        `/api/posts?search=${searchQuery.value}&limit=9&page=${currentPage.value}`,
      )
      if (!response.ok) {
        throw new Error('Posts request error')
      }
      const { data } = await response.json()
      posts.value = data.posts
      totalPage.value = data.lastPage
      //console.log(data)
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка получения списка статей'
    }
  }

  return { error, posts, currentPage, totalPage, fetchPosts }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePostsStore, import.meta.hot))
}

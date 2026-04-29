import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref } from 'vue'

export const usePostStore = defineStore('post', () => {
  const post = ref({})
  const error = ref('')
  const editMode = ref(false)

  const fetchPost = async (id) => {
    editMode.value = false
    try {
      // const response = await fetch('http://localhost:3002/posts') Путь настроен в vite.config
      const response = await fetch(`/api/posts/${id}`)
      if (!response.ok) {
        throw new Error('FetchPost request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      } else {
        post.value = data.data
      }
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка получения статьи'
    }
  }

  const addPost = async (post) => {
    try {
      const response = await fetch(`/api/posts`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify(post),
      })
      if (!response.ok) {
        throw new Error('AddPost request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      }
      return data
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка создания статьи'
    }
  }

  const updatePost = async (item) => {
    let isSuccess = false
    try {
      const response = await fetch(`/api/posts/${post.value.id}`, {
        method: 'PATCH',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          title: item.title || post.value.title,
          imageUrl: item.imageUrl,
          content: item.content,
        }),
      })
      if (!response.ok) {
        throw new Error('UpdatePost request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      } else {
        post.value = data.data
        isSuccess = true
      }
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка изменения статьи'
    }
    return isSuccess
  }

  const deletePost = async () => {
    let isSuccess = false
    try {
      const response = await fetch(`/api/posts/${post.value.id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('DeletePost request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      } else {
        isSuccess = true
      }
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка удаления статьи'
    }
    return isSuccess
  }

  const addComment = async (newComment) => {
    let isSuccess = false
    try {
      const response = await fetch(`/api/posts/${post.value.id}/comments`, {
        method: 'POST',
        headers: {
          'Content-type': 'application/json',
        },
        body: JSON.stringify({
          content: newComment,
        }),
      })
      if (!response.ok) {
        throw new Error('AddComment request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      } else {
        post.value.comments.push(data.data)
        isSuccess = true
      }
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка добавления коментария к статье'
    }
    return isSuccess
  }

  const deleteComment = async (id) => {
    let isSuccess = false
    try {
      const response = await fetch(`/api/posts/${post.value.id}/comments/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('DeleteComment request error')
      }
      const data = await response.json()
      console.log(data)
      if (data.error) {
        throw new Error(data.error)
      } else {
        post.value.comments = post.value.comments.filter((comment) => comment.id !== id)
        isSuccess = true
      }
    } catch (e) {
      console.error(e)
      error.value = 'Ошибка удаления коментария к статье'
    }
    return isSuccess
  }

  return {
    editMode,
    error,
    post,
    fetchPost,
    addPost,
    updatePost,
    deletePost,
    addComment,
    deleteComment,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(usePostStore, import.meta.hot))
}

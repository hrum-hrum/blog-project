import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref } from 'vue'

export const useModalStore = defineStore('modal', () => {
  const isVisible = ref(false)
  const message = ref('Подтвердить действие?')
  const callback = ref(null)

  const open = (msg, callbackFunction) => {
    message.value = msg || message.val
    callback.value = callbackFunction
    isVisible.value = true
  }
  const close = () => {
    isVisible.value = false
  }
  const confirm = () => {
    callback.value()
    close()
  }
  return { isVisible, message, open, close, confirm }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useModalStore, import.meta.hot))
}

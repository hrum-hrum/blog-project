<script setup>
import { RouterView, useRoute } from 'vue-router'
import LayoutHeader from './components/layout/LayoutHeader.vue'
import LayoutFooter from './components/layout/LayoutFooter.vue'
import ModalBase from './components/base/ModalBase.vue'
import { computed } from 'vue'
import ForbiddenView from './views/ForbiddenView.vue'
import { useUserStore } from './stores/user'

const route = useRoute()
const userStore = useUserStore()

const canAccess = computed(() => {
  //const route = router.currentRoute.value
  if (route.meta?.requireAdmin) {
    if (userStore.isAdmin) {
      return true
    } else {
      return false
    }
  } else return true
})
</script>

<template>
  <!-- <RouterLink to="/">Home</RouterLink> -->
  <div class="flex min-h-screen w-full flex-col bg-gray-100">
    <header class="fixed top-0 right-0 left-0 z-10 bg-white">
      <LayoutHeader />
    </header>

    <main class="mt-26 flex-1">
      <RouterView v-if="canAccess" />
      <ForbiddenView v-else />
    </main>
    <footer class="bg-white">
      <LayoutFooter />
    </footer>
    <ModalBase />
  </div>
</template>

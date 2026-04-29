import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

const backendUrl = 'http://localhost:3002'

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: backendUrl,
        changeOrigin: true,
        //rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // '/posts': {
      //   target: backendUrl,
      //   changeOrigin: true,
      // },
      // '/register': {
      //   target: backendUrl,
      //   changeOrigin: true,
      // },
      // '/login': {
      //   target: backendUrl,
      //   changeOrigin: true,
      // },
    },
  },
  plugins: [vue(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

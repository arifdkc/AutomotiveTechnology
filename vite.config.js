import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import markdownPosts from './plugins/markdown-posts.js'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), markdownPosts()],
  base: "/",
  define: {
    'import.meta.env.BUILD_YEAR': new Date().getFullYear(),
  },
  build: {
    copyPublicDir: !isSsrBuild,
  },
}))

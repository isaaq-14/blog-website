import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Replace this with your exact GitHub repository name
  base: '/blog-website/', 
  plugins: [react()],
})
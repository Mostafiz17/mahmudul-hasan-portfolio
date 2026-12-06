import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Required for a GitHub Pages project site:
  // https://USERNAME.github.io/mahmudul-hasan-portfolio/
  base: '/mahmudul-hasan-portfolio/',
})

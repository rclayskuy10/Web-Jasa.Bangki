import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Logo di-bundle lewat import di src/data/content.js, jadi tidak
// bergantung pada folder assets/. publicDir tetap aktif (default)
// agar robots.txt di public/ ikut tersalin ke dist/.
export default defineConfig({
  plugins: [react()],
})

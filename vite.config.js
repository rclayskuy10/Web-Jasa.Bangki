import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Tidak ada publicDir: logo di-bundle lewat import di src/data/content.js,
// jadi tidak bergantung pada folder assets/ yang harus ada di repo.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
})

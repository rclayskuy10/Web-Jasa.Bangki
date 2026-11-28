import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Logo Jasa Bangki ada di folder `assets/`
// (assets/photo_2026-05-30_12-56-55.jpg) — dipakai sebagai
// publicDir, jadi disalin ke dist/ saat build dan tampil di
// /photo_2026-05-30_12-56-55.jpg
export default defineConfig({
  plugins: [react()],
  publicDir: 'assets',
})

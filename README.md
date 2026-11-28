# Jasa Bangki — Website Jasa (React + Vite)

Website jasa **Jasa Bangki — IT Consultant & Solutions**, dibangun dengan
React terbaru (19.3) + Vite (8.4). Satu halaman, responsif, dengan tombol
chat WhatsApp di setiap layanan dan tombol WhatsApp mengambang.
Desain: modern minimalist sejati, tema gelap dari logo — tanpa kartu,
tanpa bayangan, tanpa gradasi CSS. Hanya teks, ruang, dan garis halus 1px.
Tema warna `#121314` (hitam logo), `#FFBD00` (kuning logo), `#F5F5F4` (teks),
`#A3A3A3` (abu). Layanan & portofolio berupa daftar baris. Logo gelap (file `ChatGPT Image May 28, 2026, 12_00_54 AM.png` di root repo,
diunggah manual oleh Riski) di-import di `src/data/content.js` agar Vite
mem-bundle-nya ke `dist/`; dipakai sebagai banner hero, monogram B navbar
(via crop CSS), dan footer. Favicon memakai SVG inline (kotak hitam + huruf B
kuning). Logo lama berlatar putih (`assets/photo_2026-05-30_12-56-55.jpg`)
tidak dipakai website ini dan tidak ada di repo baru.

## Isi website

- **Hero** — hanya jasa: judul, deskripsi layanan, dan tombol konsultasi WhatsApp
- **Layanan** — 4 layanan, masing-masing dengan tombol WhatsApp yang pesannya sudah terisi otomatis sesuai layanan
- **Cara Order** — 4 langkah: Chat WA → Konsultasi & penawaran → Pengerjaan → Serah terima
- **Portofolio** — Website SD PWS-KLK, Kas Kantor Bangki Solutions
- **Kenapa Jasa Bangki, FAQ (accordion), Kontak, Footer**
- **Tombol WhatsApp mengambang** di pojok kanan bawah

## Ubah konten tanpa utak-atik komponen

Edit **`src/data/content.js`** saja: nomor WhatsApp, daftar layanan,
fitur, portofolio, FAQ, dan langkah order semuanya ada di sana.

## Menjalankan lokal

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
npm run preview  # cek hasil build
```

## Deploy ke Vercel (gratis)

1. Push repo ini ke GitHub (sudah).
2. Di Vercel: **Add New → Project → Import** repo `rclayskuy10/Web-Link-Jasa.BangKi`.
3. Framework Preset: **Vite**. Build Command: `npm run build`, Output: `dist`.
4. Deploy — selesai, dapat URL `.vercel.app`.

WhatsApp: 0851-7210-0667 · Facebook & Instagram: @jasabangki

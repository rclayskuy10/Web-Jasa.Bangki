# Jasa Bangki — Website Jasa (React + Vite)

Website jasa **Jasa Bangki — IT Consultant & Solutions**, dibangun dengan
React (19.3) + Vite (8.4). Satu halaman, responsif, dengan tombol
chat WhatsApp di setiap layanan/produk dan tombol WhatsApp mengambang.
Desain saat ini: **Terang Premium** — latar #F7F7F5, teks hitam #121314,
kuning logo #FFBD00, kartu putih berdimensi dengan bayangan lembut.
Logo gelap (file `ChatGPT Image May 28, 2026, 12_00_54 AM.png` di root repo,
diunggah manual oleh Riski) di-import di `src/data/content.js` agar Vite
mem-bundle-nya ke `dist/`; dipakai utuh sebagai banner hero (contain),
monogram B di navbar, dan footer. Favicon memakai SVG inline (kotak hitam + huruf B
kuning).

> Catatan performa: file logo di repo masih ~2 MB. Versi terkompres ~220 KB
> sudah disiapkan — upload menggantikan file yang sama di root repo
> (tanpa perubahan kode) untuk mempercepat tampilan pertama.

## Isi website

- **Hero** — judul, deskripsi layanan, tombol konsultasi WhatsApp, dan banner logo utuh
- **Layanan** — 4 layanan, masing-masing dengan tombol WhatsApp yang pesannya sudah terisi otomatis
- **Produk Siap Pakai** — Kas Kantor, Tabungan Siswa, Arisan (masing-masing Rp750.000 sekali bayar),
  Kas Kelas (Segera Hadir), dan Paket 3 Aplikasi (Rp1.750.000)
- **Cara Order** — 4 langkah: Chat WA → Konsultasi & penawaran → Pengerjaan → Serah terima
- **Portofolio** — Website SD PWS-KLK, Kas Kantor Bangki Solutions
- **Kenapa Jasa Bangki, FAQ (accordion), Kontak, Footer**
- **Tombol WhatsApp mengambang** berlabel "Chat WA" di pojok kanan bawah

SEO: title + meta description, Open Graph, Twitter card, JSON-LD Organization,
`robots.txt` di `public/`, `lang="id"`, `<noscript>`. Sitemap dan `og:image`/
canonical menunggu domain live setelah deploy ke Vercel.

## Ubah konten tanpa utak-atik komponen

Edit **`src/data/content.js`** saja: nomor WhatsApp, daftar layanan,
produk dan harga, portofolio, FAQ, dan langkah order semuanya ada di sana.

## Menjalankan lokal

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
npm run preview  # cek hasil build
```

## Deploy ke Vercel (gratis)

1. Push repo ini ke GitHub (sudah).
2. Di Vercel: **Add New → Project → Import** repo `rclayskuy10/Web-Jasa.BangKi`.
3. Framework Preset: **Vite**. Build Command: `npm run build`, Output: `dist`.
4. Deploy — selesai, dapat URL `.vercel.app`.

WhatsApp: 0851-7210-0667 · Facebook & Instagram: @jasabangki

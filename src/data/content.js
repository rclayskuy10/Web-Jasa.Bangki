// ============================================================
// SEMUA KONTEN WEBSITE ADA DI SINI — edit file ini saja
// kalau mau ubah layanan, harga, portofolio, atau FAQ.
// ============================================================

export const WA_NUMBER = '6285172100667'
// Logo Jasa Bangki versi gelap — file PNG yang diunggah Riski ke root repo.
// Di-import langsung agar Vite mem-bundle-nya ke dist/ (lebih aman daripada
// mengandalkan publicDir, karena nama file mengandung spasi dan koma).
import logoDark from '../../ChatGPT Image May 28, 2026, 12_00_54 AM.png'
export const LOGO_URL = logoDark
export function waLink(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

export const SOCIALS = {
  facebook: 'https://www.facebook.com/jasabangki',
  instagram: 'https://www.instagram.com/jasabangki',
  whatsapp: waLink('Halo Jasa Bangki, saya ingin konsultasi'),
}

export const SERVICES = [
  {
    id: 'website',
    span: 3,
    icon: '01',
    title: 'Pembuatan Website',
    desc: 'Website company profile, sekolah, dan toko online yang cepat, rapi, dan mudah dikelola.',
    features: ['Company profile & sekolah', 'Toko online / katalog', 'Desain responsif (HP & laptop)', 'SEO dasar & cepat dibuka'],
    priceNote: 'Harga menyesuaikan kebutuhan',
    waMessage:
      'Halo Jasa Bangki, saya tertarik dengan layanan Pembuatan Website. Bisa konsultasi dulu?',
  },
  {
    id: 'aplikasi',
    span: 3,
    icon: '02',
    title: 'Aplikasi & Sistem',
    desc: 'Sistem kas, inventaris, dan administrasi agar pencatatan tidak lagi manual dan berantakan.',
    features: ['Sistem kas & keuangan', 'Inventaris & data anggota', 'Bisa diedit langsung di web', 'Laporan rapi & mudah dibaca'],
    priceNote: 'Harga menyesuaikan kebutuhan',
    waMessage:
      'Halo Jasa Bangki, saya tertarik dengan layanan Aplikasi & Sistem. Bisa konsultasi dulu?',
  },
  {
    id: 'ai-chatbot',
    span: 2,
    icon: '03',
    title: 'AI & Chatbot',
    desc: 'Chatbot website yang menjawab pertanyaan pengunjung secara otomatis — hemat waktu, tetap ramah.',
    features: ['Chatbot website 24 jam', 'Jawaban dari data usahamu', 'Hemat token AI', 'Bisa tanya di luar topik'],
    priceNote: 'Harga menyesuaikan kebutuhan',
    waMessage:
      'Halo Jasa Bangki, saya tertarik dengan layanan AI & Chatbot. Bisa konsultasi dulu?',
  },
  {
    id: 'data-ml',
    span: 2,
    icon: '04',
    title: 'Data & Machine Learning',
    desc: 'Olah data menjadi dashboard dan prediksi yang membantu mengambil keputusan, bukan sekadar angka.',
    features: ['Dashboard & laporan data', 'Analisis & prediksi sederhana', 'Machine learning terapan', 'Data science untuk usaha/sekolah'],
    priceNote: 'Harga menyesuaikan kebutuhan',
    waMessage:
      'Halo Jasa Bangki, saya tertarik dengan layanan Data & Machine Learning. Bisa konsultasi dulu?',
  },
]

// ============================================================
// PRODUK SIAP PAKAI — aplikasi Bangki Solutions yang dijual.
// Harga di bawah ini harga awal (sekali bayar, bukan bulanan).
// Edit price / priceNote di sini saja kalau mau mengubah harga.
// ============================================================
export const PRODUCTS = [
  {
    id: 'kas-kantor',
    icon: '01',
    title: 'Kas Kantor Bangki Solutions',
    badge: 'Siap Pakai',
    status: 'ready',
    desc: 'Web app kas kantor berbasis Google Apps Script + Spreadsheet — iuran, pengeluaran, dan saldo mudah dibaca semua anggota.',
    features: ['Iuran bulanan anggota', 'Pencatatan pengeluaran', 'Saldo & laporan otomatis', 'Admin bisa edit langsung di web', 'Tanggal WIB'],
    price: 'Rp750.000',
    priceNote: 'Sekali bayar · bukan bulanan',
    waMessage:
      'Halo Jasa Bangki, saya mau beli Kas Kantor Bangki Solutions (Rp750.000). Bisa dibantu setup-nya?',
  },
  {
    id: 'tabungan-siswa',
    icon: '02',
    title: 'Tabungan Siswa Bangki Solutions',
    badge: 'Siap Pakai',
    status: 'ready',
    desc: 'Tabungan siswa yang tercatat rapi — setoran, penarikan, dan saldo tiap siswa bisa dilihat kapan saja.',
    features: ['Setoran & penarikan siswa', 'Saldo per siswa', 'Laporan per kelas', 'Admin bisa edit langsung di web', 'Tanggal WIB'],
    price: 'Rp750.000',
    priceNote: 'Sekali bayar · bukan bulanan',
    waMessage:
      'Halo Jasa Bangki, saya mau beli Tabungan Siswa Bangki Solutions (Rp750.000). Bisa dibantu setup-nya?',
  },
  {
    id: 'arisan',
    icon: '03',
    title: 'Arisan Bangki Solutions',
    badge: 'Siap Pakai',
    status: 'ready',
    desc: 'Manajemen arisan lengkap — anggota, iuran tiap periode, undian pemenang, pencairan dana, dan laporan.',
    features: ['Iuran per periode', 'Undian pemenang otomatis', 'Pencairan dana tercatat', 'PIN admin tersembunyi', 'Periode aktif bisa dipilih manual'],
    price: 'Rp750.000',
    priceNote: 'Sekali bayar · bukan bulanan',
    demoUrl: 'https://script.google.com/macros/s/AKfycbwJwoV16t6OkOCH6Z9QtK5-RvdbVXbZZqO_9u-qL1_9RbnmWin2MSbZ-gsqulrmvVjJgA/exec',
    waMessage:
      'Halo Jasa Bangki, saya mau beli Arisan Bangki Solutions (Rp750.000). Bisa dibantu setup-nya?',
  },
  {
    id: 'kas-kelas',
    icon: '04',
    title: 'Kas Kelas Bangki Solutions',
    badge: 'Segera Hadir',
    status: 'soon',
    desc: 'Sama seperti Kas Kantor, tapi untuk kas kelas — setiap kelas punya kas sendiri yang tercatat rapi.',
    features: ['Iuran kas kelas', 'Pengeluaran kelas', 'Saldo & laporan per kelas', 'Admin bisa edit langsung di web'],
    price: 'Rp750.000',
    priceNote: 'Segera hadir · harga awal',
    waMessage:
      'Halo Jasa Bangki, saya mau tanya tentang Kas Kelas Bangki Solutions. Kapan bisa dipesan?',
  },
]

export const BUNDLE = {
  title: 'Paket 3 Aplikasi Bangki Solutions',
  desc: 'Kas Kantor + Tabungan Siswa + Arisan dalam satu paket. Cocok untuk sekolah yang mau semuanya langsung jalan.',
  price: 'Rp1.750.000',
  oldPrice: 'Rp2.250.000',
  priceNote: 'Sekali bayar · hemat Rp500.000',
  waMessage:
    'Halo Jasa Bangki, saya mau beli Paket 3 Aplikasi Bangki Solutions (Rp1.750.000). Bisa dibantu setup-nya?',
}

export const STEPS = [
  {
    no: '01',
    title: 'Chat WhatsApp',
    desc: 'Klik tombol WhatsApp di layanan yang kamu butuhkan. Ceritakan kebutuhanmu, gratis.',
  },
  {
    no: '02',
    title: 'Konsultasi & Penawaran',
    desc: 'Diskusikan ruang lingkup, fitur, dan harga yang transparan di awal — tanpa biaya tersembunyi.',
  },
  {
    no: '03',
    title: 'Pengerjaan',
    desc: 'Proyek dikerjakan dan kamu bisa memantau progresnya, dengan revisi sesuai kesepakatan.',
  },
  {
    no: '04',
    title: 'Serah Terima & Dukungan',
    desc: 'Website/aplikasi diserahkan, plus dukungan setelah selesai kalau ada yang perlu dibantu.',
  },
]

export const PROJECTS = [
  {
    title: 'Website SD Pinang Witmas Sejati',
    category: 'Website Sekolah + Chatbot AI',
    desc: 'Website sekolah lengkap dengan visi-misi resmi, galeri, dan chatbot AI hemat token.',
    url: 'https://sd-pws-klk.vercel.app/',
    linkLabel: 'Kunjungi website',
  },
  {
    title: 'Kas Kantor Bangki Solutions',
    category: 'Sistem Kas Kantor',
    desc: 'Web app kas kantor berbasis Google Apps Script — iuran, pengeluaran, dan saldo mudah dibaca anggota.',
    url: null,
    linkLabel: 'Tanya via WhatsApp',
  },
]

export const FAQS = [
  {
    q: 'Berapa biayanya?',
    a: 'Harga menyesuaikan kebutuhan dan ruang lingkup proyek. Konsultasi awal gratis — ceritakan dulu kebutuhanmu via WhatsApp, penawaran yang transparan diberikan sebelum pengerjaan dimulai.',
  },
  {
    q: 'Berapa lama pengerjaan?',
    a: 'Tergantung kompleksitas. Website company profile umumnya lebih cepat daripada sistem/aplikasi dengan banyak fitur. Estimasi waktu disampaikan di tahap penawaran, sebelum kamu memutuskan.',
  },
  {
    q: 'Apakah bisa revisi?',
    a: 'Bisa, sesuai kesepakatan di awal. Revisi wajar selama pengerjaan termasuk dalam penawaran, supaya hasilnya sesuai harapanmu.',
  },
  {
    q: 'Bagaimana pembayaran?',
    a: 'Pembayaran dibicarakan di awal setelah penawaran disepakati. Biasanya ada DP di awal pengerjaan dan pelunasan saat serah terima.',
  },
  {
    q: 'Apakah ada garansi / dukungan setelah selesai?',
    a: 'Ada dukungan setelah serah terima untuk hal-hal yang perlu dibantu, misalnya perbaikan kecil atau panduan penggunaan. Detailnya menyesuaikan jenis proyek.',
  },
  {
    q: 'Apa yang saya dapat saat membeli aplikasi siap pakai?',
    a: 'Web app + spreadsheet database-nya, panduan pemasangan dan penggunaan, serta bantuan setup awal. Aplikasi berbasis Google Apps Script, jadi tidak ada biaya hosting bulanan.',
  },
  {
    q: 'Apakah aplikasinya bisa disesuaikan dengan nama sekolah / kantor saya?',
    a: 'Bisa. Nama, daftar anggota, dan jumlah iuran disesuaikan saat setup awal. Kalau butuh fitur tambahan di luar paket, ceritakan dulu via WhatsApp — akan dibuatkan penawaran terpisah.',
  },
]

export const WHY_US = [
  {
    title: 'Satu penanggung jawab',
    desc: 'Satu penanggung jawab — bukan dilempar ke banyak orang.',
  },
  {
    title: 'Komunikasi langsung via WA',
    desc: 'Fast respons, progres bisa dipantau, tidak berbelit.',
  },
  {
    title: 'Harga transparan di awal',
    desc: 'Penawaran jelas sebelum pengerjaan, tanpa biaya tersembunyi.',
  },
  {
    title: 'Dukungan setelah selesai',
    desc: 'Tidak ditinggal setelah serah terima — tetap bisa dibantu.',
  },
]

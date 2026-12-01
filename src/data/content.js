// ============================================================
// SEMUA KONTEN WEBSITE ADA DI SINI — edit file ini saja
// kalau mau ubah layanan, harga, portofolio, atau FAQ.
// ============================================================

export const WA_NUMBER = '6285172100667'
// Logo Jasa Bangki versi gelap — MASIH di root repo.
// PENTING: import ini harus sama dengan lokasi file di GitHub.
// Kalau logonya sudah dipindah ke assets/, ubah path ini ke
// '../../assets/logo-jasa-bangki.png' — jangan ubah sebelum itu.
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

export const TECHS = ['React', 'Next.js', 'Laravel', 'Flutter', 'Google Apps Script', 'AI & Chatbot']

// Angka dampak — HANYA angka yang benar-benar bisa dibuktikan.
// Jangan isi angka proyek/klien dari ingatan; minta angkanya ke Riski dulu.
export const STATS = [
  { value: '3', label: 'Aplikasi siap pakai' },
  { value: '4', label: 'Layanan utama' },
  { value: '100%', label: 'Kode & data milik Anda' },
]

// Tiga prinsip cara kerja — ala "Bangun. Integrasikan. Operasikan."
export const PRINCIPLES = [
  {
    title: 'Satu penanggung jawab',
    desc: 'Dari konsultasi sampai serah terima, kamu bicara dengan orang yang sama — bukan dilempar ke banyak orang.',
  },
  {
    title: 'Sistem tetap milik Anda',
    desc: 'Kode, data, dan spreadsheet diserahkan ke kamu. Aplikasi berbasis Google Apps Script, jadi tidak ada biaya hosting bulanan.',
  },
  {
    title: 'Dukungan setelah selesai',
    desc: 'Setelah go-live, tetap bisa dibantu — perbaikan kecil, panduan penggunaan, dan perawatan sesuai kesepakatan.',
  },
]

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

// Studi kasus portofolio — Tantangan → Solusi → Hasil.
export const CASE_STUDIES = [
  {
    title: 'Kas Kantor Bangki Solutions',
    category: 'Sistem Kas Kantor',
    challenge:
      'Bendahara kas kantor mencatat iuran 12 anggota di spreadsheet — saldo dan laporan sulit dibaca anggota.',
    solution:
      'Web app kas kantor: iuran, pengeluaran, dan saldo dalam satu tempat, admin bisa edit langsung di web, tanggal WIB, plus grafik kategori pengeluaran.',
    result:
      'Saldo dan laporan bisa dibaca semua anggota tanpa membuka spreadsheet.',
    url: null,
    linkLabel: 'Tanya via WhatsApp',
    waMessage:
      'Halo Jasa Bangki, saya ingin tahu lebih lanjut tentang Kas Kantor Bangki Solutions.',
  },
  {
    title: 'Tabungan Siswa Bangki Solutions',
    category: 'Sistem Tabungan Siswa',
    challenge:
      'Setoran dan saldo tabungan siswa tercatat manual per kelas, sulit dicek kapan saja.',
    solution:
      'Web app tabungan siswa: setoran, penarikan, saldo per siswa, dan laporan per kelas dalam satu sistem.',
    result: 'Catatan tabungan tercatat rapi dan saldo tiap siswa bisa dicek kapan saja.',
    url: null,
    linkLabel: 'Tanya via WhatsApp',
    waMessage:
      'Halo Jasa Bangki, saya ingin tahu lebih lanjut tentang Tabungan Siswa Bangki Solutions.',
  },
  {
    title: 'Arisan Bangki Solutions',
    category: 'Manajemen Arisan',
    challenge:
      'Iuran tiap periode, undian pemenang, dan pencairan dana arisan dikelola manual dan rawan salah catat.',
    solution:
      'Web app arisan: iuran per periode, undian pemenang, pencairan dana tercatat, PIN admin tersembunyi, dan periode aktif bisa dipilih manual.',
    result: 'Arisan berjalan rapi — pemenang bisa ditandai lunas dan laporan siap dibaca.',
    url: 'https://script.google.com/macros/s/AKfycbwJwoV16t6OkOCH6Z9QtK5-RvdbVXbZZqO_9u-qL1_9RbnmWin2MSbZ-gsqulrmvVjJgA/exec',
    linkLabel: 'Lihat demo',
    waMessage:
      'Halo Jasa Bangki, saya ingin tahu lebih lanjut tentang Arisan Bangki Solutions.',
  },
  {
    title: 'Website SD Pinang Witmas Sejati',
    category: 'Website Sekolah + Chatbot AI',
    challenge:
      'Website sekolah harus tampil profesional untuk akreditasi, dan chatbot lamanya boros token AI.',
    solution:
      'Website Next.js dengan visi-misi resmi, galeri, dan chatbot AI yang menjawab pertanyaan sekolah tanpa token — pertanyaan umum baru memakai AI.',
    result: 'Website rapi dan simetris; pertanyaan sekolah dijawab chatbot secara instan.',
    url: 'https://sd-pws-klk.vercel.app/',
    linkLabel: 'Kunjungi website',
    waMessage:
      'Halo Jasa Bangki, saya ingin tahu lebih lanjut tentang Website SD Pinang Witmas Sejati.',
  },
]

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

// Tabel harga — hanya harga yang sudah pasti. Layanan custom
// masih "Hubungi kami" sampai Riski memberi harga "mulai dari".
export const PRICING = [
  {
    group: 'Konsultasi',
    rows: [
      {
        name: 'Konsultasi Awal',
        desc: '30–60 menit online, 1 topik, ringkasan tertulis singkat.',
        price: 'Gratis',
        waMessage: 'Halo Jasa Bangki, saya mau Konsultasi Awal (gratis).',
      },
    ],
  },
  {
    group: 'Aplikasi Siap Pakai',
    rows: [
      {
        name: 'Kas Kantor / Tabungan Siswa / Arisan',
        desc: 'Web app + spreadsheet database, panduan pemasangan dan penggunaan, bantuan setup awal.',
        price: 'Rp750.000',
        priceNote: 'Sekali bayar',
        waMessage: 'Halo Jasa Bangki, saya mau beli aplikasi siap pakai (Rp750.000).',
      },
      {
        name: 'Paket 3 Aplikasi',
        desc: 'Kas Kantor + Tabungan Siswa + Arisan dalam satu paket.',
        price: 'Rp1.750.000',
        priceNote: 'Sekali bayar · hemat Rp500.000',
        waMessage: 'Halo Jasa Bangki, saya mau beli Paket 3 Aplikasi (Rp1.750.000).',
      },
    ],
  },
  {
    group: 'Layanan Custom',
    rows: [
      {
        name: 'Website',
        desc: 'Company profile / sekolah / toko online, desain sesuai brand, tombol WhatsApp, SEO dasar.',
        price: 'Hubungi kami',
        waMessage: 'Halo Jasa Bangki, saya mau tanya harga pembuatan Website.',
      },
      {
        name: 'Aplikasi Custom',
        desc: 'Sistem sesuai alur kerjamu — kas, inventaris, administrasi, login & hak akses, laporan.',
        price: 'Hubungi kami',
        waMessage: 'Halo Jasa Bangki, saya mau tanya harga Aplikasi Custom.',
      },
      {
        name: 'AI & Chatbot',
        desc: 'Chatbot website yang menjawab dari data usahamu, hemat token AI.',
        price: 'Hubungi kami',
        waMessage: 'Halo Jasa Bangki, saya mau tanya harga AI & Chatbot.',
      },
    ],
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
  {
    q: 'Siapa pemilik kode sumber dan data aplikasi?',
    a: 'Milik kamu. Setelah serah terima, kode, data, dan spreadsheet diserahkan ke kamu. Komponen umum yang dipakai ulang di banyak proyek tetap bisa kamu gunakan untuk sistem tersebut.',
  },
  {
    q: 'Di mana data disimpan?',
    a: 'Pada infrastruktur yang kamu setujui — umumnya spreadsheet dan Google Apps Script milik kamu sendiri, jadi datanya tetap di tanganmu.',
  },
]

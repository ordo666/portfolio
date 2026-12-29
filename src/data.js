// Ganti semua data di file ini dengan informasi kamu sendiri.
export const profile = {
  name: 'Mulyadi',
  role: 'Junior Fullstack Developer',
  tagline: 'Mahasiswa Informatika yang membangun aplikasi web dari frontend hingga backend.',
  location: 'Indonesia',
  // Foto profil: taruh file foto di folder "public", lalu tulis namanya di sini (diawali "/").
  // Kalau file belum ada, yang tampil adalah inisial nama.
  photo: '/mull.jpeg',
  email: 'mullyadii.1707@gmail.com',
  about: [
    'Saya mahasiswa Informatika di Universitas Siber Asia yang fokus pada pengembangan web. Saya menyukai proses mengubah ide menjadi aplikasi yang berjalan utuh, mulai dari tampilan antarmuka hingga server dan database.',
    'Saya mengikuti bootcamp Fullstack Developer dari Dicoding melalui program DBS Foundation Coding Camp. Di sana saya mempelajari pengembangan web modern dengan JavaScript, React, Node.js, dan REST API, serta terus mengasah kemampuan lewat proyek nyata.',
  ],
  stats: [
    { value: 'S1', label: 'Informatika' },
    { value: 'DBS', label: 'Foundation Coding Camp' },
    { value: 'Fullstack', label: 'Web Developer' },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/ordo666' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mulyadi413091275' },
    { label: 'Instagram', url: 'https://www.instagram.com/mlydi____/' },
  ],
}

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML & CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'REST API'] },
  { group: 'Tools', items: ['Git', 'Vite', 'VS Code', 'Netlify'] },
]

export const projects = [
  {
    title: 'Game Top-Up Store',
    year: '2026',
    desc: 'Platform top-up game dengan pembayaran otomatis, manajemen produk, dan dashboard admin.',
    tags: ['Next.js', 'Prisma', 'Tailwind'],
    link: 'https://phanorastore.com',
  },
  {
    title: 'Task Manager App',
    year: '2025',
    desc: 'Aplikasi manajemen tugas dengan drag & drop, label, dan sinkronisasi real-time.',
    tags: ['React', 'Node.js', 'Socket.io'],
    link: 'https://warm-tapioca-ebfb5e.netlify.app',
  },
  {
    title: 'Landing Page UMKM',
    year: '2025',
    desc: 'Website promosi responsif untuk usaha kecil dengan fokus pada kecepatan dan SEO.',
    tags: ['React', 'Tailwind', 'Vite'],
    link: 'https://fantastic-pastelito-5d07d9.netlify.app',
  },
  {
    title: 'Weather Dashboard',
    year: '2024',
    desc: 'Dashboard cuaca dengan grafik prakiraan 7 hari menggunakan API publik.',
    tags: ['JavaScript', 'Chart.js', 'API'],
    link: 'https://cuaca-dashboard.netlify.app',
  },
]

export const experience = [
  // Ganti teks "Tahun" dengan tahun yang sebenarnya, misalnya '2025'
  { period: 'Tahun', title: 'Bootcamp Fullstack Developer', place: 'Dicoding × DBS Foundation Coding Camp', desc: 'Mempelajari pengembangan aplikasi web fullstack: frontend dengan React, backend dengan Node.js, REST API, dan deployment.' },
  { period: 'Tahun — Sekarang', title: 'S1 Informatika', place: 'Universitas Siber Asia', desc: 'Mempelajari dasar ilmu komputer, rekayasa perangkat lunak, dan pengembangan aplikasi.' },
]

// SERTIFIKASI — tambah, hapus, atau ubah sesuai sertifikat yang kamu punya.
// title : nama sertifikat / kelas
// issuer: penerbit (misalnya Dicoding)
// date  : bulan & tahun terbit
// link  : URL verifikasi sertifikat (di Dicoding: dicoding.com/certificates/KODE). Isi '' kalau tidak ada.
// Urutan: terbaru di atas. Sertifikat baru → taruh paling atas.
export const certifications = [
  {
    title: 'Belajar Fundamental Front-End Web Development',
    issuer: 'Dicoding Indonesia',
    date: 'Oktober 2026',
    link: 'https://www.dicoding.com/certificates/98XW85Y7WPM3',
  },
  {
    title: 'Administrasi Sistem Linux',
    issuer: 'Adinusa',
    date: 'April 2026',
    link: 'https://adinusa.id/course/publisher/show/f81aae58-5b4b-40a9-a63a-4f12cec4ba71',
  },
  {
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    date: 'Januari 2026',
    link: 'https://www.dicoding.com/certificates/MRZM6911KPYQ',
  },
  {
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    date: 'Januari 2026',
    link: 'https://www.dicoding.com/certificates/NVP7JRRJOXR0',
  },
  {
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    date: 'Januari 2026',
    link: 'https://www.dicoding.com/certificates/NVP7NMN84ZR0',
  },
  {
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    date: 'Oktober 2025',
    link: 'https://www.dicoding.com/certificates/RVZKGE8DOXD5',
  },
]

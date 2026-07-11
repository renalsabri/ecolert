export const riskQuestions = [
  {
    id: 1,
    question: 'Apakah ada bau menyengat atau asap berwarna di sekitar area energi?',
    options: [
      { label: 'Tidak ada sama sekali', score: 0 },
      { label: 'Kadang-kadang terasa', score: 2 },
      { label: 'Sering dan mengganggu', score: 4 },
    ],
  },
  {
    id: 2,
    question: 'Seberapa dekat lokasi dengan pemukiman atau sekolah?',
    options: [
      { label: 'Lebih dari 500 meter', score: 0 },
      { label: '100–500 meter', score: 2 },
      { label: 'Kurang dari 100 meter', score: 4 },
    ],
  },
  {
    id: 3,
    question: 'Apakah pernah ada kebocoran cairan atau suara mesin tidak normal?',
    options: [
      { label: 'Belum pernah', score: 0 },
      { label: 'Pernah, tapi jarang', score: 2 },
      { label: 'Sering terjadi', score: 4 },
    ],
  },
  {
    id: 4,
    question: 'Apakah ada tanda peringatan bahaya di lokasi?',
    options: [
      { label: 'Ada dan jelas terlihat', score: 0 },
      { label: 'Ada tapi sudah pudar', score: 2 },
      { label: 'Tidak ada sama sekali', score: 4 },
    ],
  },
]

export function getRiskLevel(score) {
  const maxScore = riskQuestions.length * 4
  const percentage = Math.round((score / maxScore) * 100)

  if (percentage <= 25) {
    return {
      level: 'Rendah',
      color: 'text-eco-600',
      bg: 'bg-eco-100',
      bar: 'bg-eco-500',
      description: 'Kondisi saat ini relatif aman, namun tetap waspada.',
      suggestions: [
        'Lakukan pemeriksaan rutin setiap bulan.',
        'Pastikan tanda peringatan selalu terbaca.',
        'Kenali nomor darurat setempat.',
      ],
    }
  }
  if (percentage <= 50) {
    return {
      level: 'Sedang',
      color: 'text-amber-600',
      bg: 'bg-amber-100',
      bar: 'bg-amber-500',
      description: 'Terdapat beberapa indikator yang perlu diperhatikan.',
      suggestions: [
        'Hindari area saat angin menuju pemukiman.',
        'Laporkan kondisi tidak normal melalui menu Laporan.',
        'Edukasi keluarga tentang tanda bahaya.',
      ],
    }
  }
  if (percentage <= 75) {
    return {
      level: 'Tinggi',
      color: 'text-orange-600',
      bg: 'bg-orange-100',
      bar: 'bg-orange-500',
      description: 'Risiko signifikan terdeteksi. Segera ambil tindakan pencegahan.',
      suggestions: [
        'Jaga jarak aman minimal 200 meter dari sumber.',
        'Siapkan rencana evakuasi keluarga.',
        'Segera buat laporan resmi melalui aplikasi ini.',
      ],
    }
  }
  return {
    level: 'Sangat Tinggi',
    color: 'text-red-600',
    bg: 'bg-red-100',
    bar: 'bg-red-500',
    description: 'Kondisi berpotensi berbahaya. Tindakan segera diperlukan.',
    suggestions: [
      'Evakuasi ke area terbuka jika ada bau atau asap kuat.',
      'Hubungi layanan darurat setempat.',
      'Buat laporan segera dan simpan kode unik Anda.',
    ],
  }
}

export const mockReportStatuses = {
  default: {
    status: 'Sedang Ditinjau',
    statusColor: 'bg-amber-100 text-amber-700',
    expert: 'Tim Penanggulangan Bencana',
    message:
      'Laporan Anda telah diterima dan sedang ditinjau oleh petugas terkait. Estimasi tanggapan: 1–3 hari kerja.',
    updatedAt: '10 Jul 2026',
  },
  reviewed: {
    status: 'Ditanggapi',
    statusColor: 'bg-eco-100 text-eco-700',
    expert: 'Dr. Sari Wijaya — Ahli Lingkungan',
    message:
      'Berdasarkan laporan Anda, tim lapangan akan melakukan inspeksi minggu depan. Sementara itu, hindari area dalam radius 150 meter dan pantau kondisi cuaca.',
    updatedAt: '8 Jul 2026',
  },
  resolved: {
    status: 'Selesai',
    statusColor: 'bg-blue-100 text-blue-700',
    expert: 'Dinas Energi Terbarukan',
    message:
      'Inspeksi telah selesai dilakukan. Sumber potensi bahaya telah dimitigasi. Terima kasih atas partisipasi Anda.',
    updatedAt: '5 Jul 2026',
  },
}

export const educationArticles = [
  {
    id: 1,
    title: 'Mengenal Energi Non-Konvensional',
    summary: 'Pelajari jenis-jenis energi alternatif dan potensi risikonya di lingkungan sekitar.',
    icon: '⚡',
    readTime: '3 menit',
    color: 'from-emerald-400 to-teal-500',
  },
  {
    id: 2,
    title: 'Tanda Bahaya yang Perlu Diwaspadai',
    summary: 'Kenali gejala awal kebocoran, polusi udara, dan gangguan lingkungan.',
    icon: '⚠️',
    readTime: '4 menit',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 3,
    title: 'Langkah Aman Saat Evakuasi',
    summary: 'Panduan praktis menjaga keselamatan diri dan keluarga saat situasi darurat.',
    icon: '🛡️',
    readTime: '5 menit',
    color: 'from-blue-400 to-indigo-500',
  },
]

export const quizQuestions = [
  {
    id: 1,
    question: 'Apa tindakan pertama jika mencium bau gas menyengat?',
    options: [
      'Menyalakan api untuk memeriksa sumber',
      'Menjauh ke area terbuka dan laporkan',
      'Menutup pintu dan jendela saja',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    question: 'Jarak aman minimal dari sumber polusi udara berbahaya?',
    options: ['10 meter', '50 meter', '200 meter'],
    correctIndex: 2,
  },
]

export function generateUniqueCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const segment = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `EA-${segment()}-${segment()}`
}

export function getMockStatusForCode(code) {
  const normalized = code.trim().toUpperCase()
  if (normalized.endsWith('A') || normalized.includes('EA-DEMO')) {
    return mockReportStatuses.reviewed
  }
  if (normalized.endsWith('Z')) {
    return mockReportStatuses.resolved
  }
  return mockReportStatuses.default
}

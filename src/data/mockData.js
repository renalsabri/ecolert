export const riskQuestions = [
  {
    id: 1,
    question:
      "Apakah ada bau menyengat atau asap berwarna di sekitar area energi?",
    options: [
      { label: "Tidak ada sama sekali", score: 0 },
      { label: "Kadang-kadang terasa", score: 2 },
      { label: "Sering dan mengganggu", score: 4 },
    ],
  },
  {
    id: 2,
    question: "Seberapa dekat lokasi dengan pemukiman atau sekolah?",
    options: [
      { label: "Lebih dari 500 meter", score: 0 },
      { label: "100–500 meter", score: 2 },
      { label: "Kurang dari 100 meter", score: 4 },
    ],
  },
  {
    id: 3,
    question:
      "Apakah pernah ada kebocoran cairan atau suara mesin tidak normal?",
    options: [
      { label: "Belum pernah", score: 0 },
      { label: "Pernah, tapi jarang", score: 2 },
      { label: "Sering terjadi", score: 4 },
    ],
  },
  {
    id: 4,
    question: "Apakah ada tanda peringatan bahaya di lokasi?",
    options: [
      { label: "Ada dan jelas terlihat", score: 0 },
      { label: "Ada tapi sudah pudar", score: 2 },
      { label: "Tidak ada sama sekali", score: 4 },
    ],
  },
];

export function getRiskLevel(score) {
  const maxScore = riskQuestions.length * 4;
  const percentage = Math.round((score / maxScore) * 100);

  if (percentage <= 25) {
    return {
      level: "Rendah",
      color: "text-eco-600",
      bg: "bg-eco-100",
      bar: "bg-eco-500",
      description: "Kondisi saat ini relatif aman, namun tetap waspada.",
      suggestions: [
        "Lakukan pemeriksaan rutin setiap bulan.",
        "Pastikan tanda peringatan selalu terbaca.",
        "Kenali nomor darurat setempat.",
      ],
    };
  }
  if (percentage <= 50) {
    return {
      level: "Sedang",
      color: "text-amber-600",
      bg: "bg-amber-100",
      bar: "bg-amber-500",
      description: "Terdapat beberapa indikator yang perlu diperhatikan.",
      suggestions: [
        "Hindari area saat angin menuju pemukiman.",
        "Laporkan kondisi tidak normal melalui menu Laporan.",
        "Edukasi keluarga tentang tanda bahaya.",
      ],
    };
  }
  if (percentage <= 75) {
    return {
      level: "Tinggi",
      color: "text-orange-600",
      bg: "bg-orange-100",
      bar: "bg-orange-500",
      description:
        "Risiko signifikan terdeteksi. Segera ambil tindakan pencegahan.",
      suggestions: [
        "Jaga jarak aman minimal 200 meter dari sumber.",
        "Siapkan rencana evakuasi keluarga.",
        "Segera buat laporan resmi melalui aplikasi ini.",
      ],
    };
  }
  return {
    level: "Sangat Tinggi",
    color: "text-red-600",
    bg: "bg-red-100",
    bar: "bg-red-500",
    description: "Kondisi berpotensi berbahaya. Tindakan segera diperlukan.",
    suggestions: [
      "Evakuasi ke area terbuka jika ada bau atau asap kuat.",
      "Hubungi layanan darurat setempat.",
      "Buat laporan segera dan simpan kode unik Anda.",
    ],
  };
}

export const mockReportStatuses = {
  default: {
    status: "Sedang Ditinjau",
    statusColor: "bg-amber-100 text-amber-700",
    expert: "Tim Penanggulangan Bencana",
    message:
      "Laporan Anda telah diterima dan sedang ditinjau oleh petugas terkait. Estimasi tanggapan: 1–3 hari kerja.",
    updatedAt: "10 Jul 2026",
  },
  reviewed: {
    status: "Ditanggapi",
    statusColor: "bg-eco-100 text-eco-700",
    expert: "Dr. Sari Wijaya — Ahli Lingkungan",
    message:
      "Berdasarkan laporan Anda, tim lapangan akan melakukan inspeksi minggu depan. Sementara itu, hindari area dalam radius 150 meter dan pantau kondisi cuaca.",
    updatedAt: "8 Jul 2026",
  },
  resolved: {
    status: "Selesai",
    statusColor: "bg-blue-100 text-blue-700",
    expert: "Dinas Energi Terbarukan",
    message:
      "Inspeksi telah selesai dilakukan. Sumber potensi bahaya telah dimitigasi. Terima kasih atas partisipasi Anda.",
    updatedAt: "5 Jul 2026",
  },
};

export const educationArticles = [
  {
    id: 1,
    title: "Mengenal Energi Non-Konvensional",
    summary:
      "Pelajari jenis-jenis energi alternatif dan potensi risikonya di lingkungan sekitar.",
    icon: "⚡",
    readTime: "4 menit",
    color: "from-emerald-400 to-teal-500",
    content: `
      <div class="text-sm">
        <p class="mb-4 text-slate-600 leading-relaxed">Transisi menuju <strong>energi bersih</strong> terus dipercepat. Walaupun ramah lingkungan, setiap jenis teknologi energi memiliki karakteristik dan risikonya masing-masing yang wajib kita ketahui.</p>
        
        <div class="mb-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <h3 class="font-bold text-slate-800 mb-1 flex items-center gap-2">☀️ Tenaga Surya (Solar PV)</h3>
          <p class="text-slate-600"><strong>Risiko:</strong> Inverter overheating, potensi korsleting listrik pemicu kebakaran, dan bahaya kimia jika baterai bocor.</p>
        </div>

        <div class="mb-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <h3 class="font-bold text-slate-800 mb-1 flex items-center gap-2">💧 Hidrogen Hijau</h3>
          <p class="text-slate-600"><strong>Risiko:</strong> Sifat gas hidrogen sangat mudah terbakar, tidak berbau, dan apinya nyaris tak terlihat. Kebocoran sulit disadari tanpa sensor.</p>
        </div>

        <div class="mb-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <h3 class="font-bold text-slate-800 mb-1 flex items-center gap-2">🌋 Panas Bumi</h3>
          <p class="text-slate-600"><strong>Risiko:</strong> Kemungkinan terlepasnya gas beracun (H₂S), tanah ambles, atau tercemarnya air tanah akibat pipa retak.</p>
        </div>

        <div class="mt-5 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-4">
          <p class="font-medium text-amber-800">💡 <strong>Insight Eco-Alert:</strong> Ketakutan masyarakat sering kali muncul dari ketidaktahuan. Membaca panduan ini adalah langkah awal perlindungan Anda.</p>
        </div>
      </div>
    `,
  },
  {
    id: 2,
    title: "Tanda Bahaya yang Perlu Diwaspadai",
    summary:
      "Kenali gejala awal kebocoran, polusi udara, dan gangguan lingkungan.",
    icon: "⚠️",
    readTime: "4 menit",
    color: "from-amber-400 to-orange-500",
    content: `
      <div class="text-sm">
        <p class="mb-4 text-slate-600 leading-relaxed">Banyak kecelakaan fatal bisa dicegah jika tanggap mengenali ciri awalnya. Jangan abaikan perubahan sekecil apa pun di area instalasi.</p>
        
        <h3 class="mb-3 font-bold text-slate-800 border-b pb-2">Kenali dari Panca Indera</h3>
        <ul class="space-y-3 mb-6">
          <li class="flex gap-3 text-slate-600">
            <span class="text-lg shrink-0">👃</span> 
            <span><strong>Penciuman:</strong> Bau "telur busuk" adalah ciri H₂S. Waspadai bau menyengat plastik/kimia terbakar di area baterai.</span>
          </li>
          <li class="flex gap-3 text-slate-600">
            <span class="text-lg shrink-0">👂</span> 
            <span><strong>Pendengaran:</strong> Bunyi mendesis pelan di dekat pipa gas. Segera bertindak jika alarm mesin berbunyi.</span>
          </li>
          <li class="flex gap-3 text-slate-600">
            <span class="text-lg shrink-0">👀</span> 
            <span><strong>Penglihatan:</strong> Asap tebal, percikan api kabel, air sungai keruh tiba-tiba, atau tumbuhan layu dalam satu radius.</span>
          </li>
        </ul>

        <div class="rounded-xl border-l-4 border-orange-500 bg-orange-50 p-4">
          <h3 class="font-bold text-orange-900 mb-1">Indikator Mesin</h3>
          <p class="text-orange-800">Perhatikan voltase fluktuatif (lampu meredup-terang). Jika layar mesin error (merah) atau mesin pendingin mati mendadak, segera evakuasi.</p>
        </div>
      </div>
    `,
  },
  {
    id: 3,
    title: "Langkah Aman Saat Evakuasi",
    summary:
      "Panduan praktis menjaga keselamatan diri dan keluarga saat situasi darurat.",
    icon: "🛡️",
    readTime: "5 menit",
    color: "from-blue-400 to-indigo-500",
    content: `
      <div class="text-sm">
        <p class="mb-4 text-slate-600 leading-relaxed">Saat situasi krisis, jangan panik. Ikuti 4 langkah evakuasi <strong>S-E-L-A-M-A-T</strong> berikut.</p>
        
        <div class="space-y-3">
          <div class="flex gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">1</div>
            <div>
              <h4 class="font-bold text-slate-800">Stop (Hentikan)</h4>
              <p class="text-slate-600 mt-1">Matikan alat elektronik. Jangan mencoba memperbaiki mesin sendiri jika bukan ahlinya.</p>
            </div>
          </div>

          <div class="flex gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">2</div>
            <div>
              <h4 class="font-bold text-slate-800">Jauhi Sumber</h4>
              <p class="text-slate-600 mt-1">Berjalan cepat, jangan berlari panik. Saat bocor gas, perhatikan arah angin dan bergeraklah berlawanan.</p>
            </div>
          </div>

          <div class="flex gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">3</div>
            <div>
              <h4 class="font-bold text-slate-800">Titik Kumpul</h4>
              <p class="text-slate-600 mt-1">Pergi ke lokasi aman. Pantang kembali mengambil barang sebelum ada aba-aba aman.</p>
            </div>
          </div>

          <div class="flex gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
            <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">4</div>
            <div>
              <h4 class="font-bold text-slate-800">Lapor Anonim</h4>
              <p class="text-slate-600 mt-1">Gunakan fitur Laporan di aplikasi Eco-Alert. Kami menjaga rahasia Anda lewat kode unik.</p>
            </div>
          </div>
        </div>

        <div class="mt-5 rounded-xl border-l-4 border-red-500 bg-red-50 p-4">
          <p class="font-medium text-red-800">🚫 <strong>LARANGAN KERAS:</strong> Jangan nyalakan pemantik/saklar lampu saat tercium bau gas. Jangan siram baterai terbakar dengan air.</p>
        </div>
      </div>
    `,
  },
];

export const quizQuestions = [
  {
    id: 1,
    question: "Apa tindakan pertama jika mencium bau gas menyengat?",
    options: [
      "Menyalakan api untuk memeriksa sumber",
      "Menjauh ke area terbuka dan laporkan",
      "Menutup pintu dan jendela saja",
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    question: "Jarak aman minimal dari sumber polusi udara berbahaya?",
    options: ["10 meter", "50 meter", "200 meter"],
    correctIndex: 2,
  },
];

export function generateUniqueCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const segment = () =>
    Array.from(
      { length: 4 },
      () => chars[Math.floor(Math.random() * chars.length)],
    ).join("");
  return `EA-${segment()}-${segment()}`;
}

export function getMockStatusForCode(code) {
  const normalized = code.trim().toUpperCase();
  if (normalized.endsWith("A") || normalized.includes("EA-DEMO")) {
    return mockReportStatuses.reviewed;
  }
  if (normalized.endsWith("Z")) {
    return mockReportStatuses.resolved;
  }
  return mockReportStatuses.default;
}

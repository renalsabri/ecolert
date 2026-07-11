const menuItems = [
  {
    id: 'risiko',
    title: 'Cek Risiko',
    description: 'Jawab pertanyaan singkat dan dapatkan skor bahaya beserta saran pencegahan.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    gradient: 'from-emerald-500 to-teal-600',
    bgLight: 'bg-emerald-50',
  },
  {
    id: 'laporan',
    title: 'Laporan',
    description: 'Laporkan potensi bahaya secara anonim dan dapatkan kode unik laporan Anda.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    gradient: 'from-blue-500 to-indigo-600',
    bgLight: 'bg-blue-50',
  },
  {
    id: 'status',
    title: 'Cek Status Laporan',
    description: 'Masukkan kode unik untuk melihat tanggapan dari petugas atau ahli.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    gradient: 'from-violet-500 to-purple-600',
    bgLight: 'bg-violet-50',
  },
  {
    id: 'edukasi',
    title: 'Edukasi',
    description: 'Baca materi visual, ikuti kuis singkat, dan kumpulkan poin serta lencana.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    gradient: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50',
  },
]

export default function Dashboard({ onNavigate }) {
  return (
    <div>
      <section className="mb-6 rounded-2xl bg-gradient-to-br from-eco-600 to-emerald-700 p-6 text-white shadow-card">
        <p className="mb-1 text-sm font-medium text-eco-100">Selamat datang</p>
        <h2 className="mb-2 text-2xl font-bold">Platform Keselamatan Energi</h2>
        <p className="text-sm leading-relaxed text-eco-50/90">
          Akses langsung tanpa login. Pilih menu di bawah untuk mulai.
        </p>
      </section>

      <div className="grid gap-3">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className="group card-surface flex items-start gap-4 text-left transition hover:border-eco-200 hover:shadow-card-hover"
          >
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-sm`}>
              {item.icon}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900 group-hover:text-eco-700">{item.title}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-500">{item.description}</p>
            </div>
            <svg
              className="mt-1 h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-eco-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-slate-400">
        Gratis · Anonim · Tanpa registrasi
      </p>
    </div>
  )
}

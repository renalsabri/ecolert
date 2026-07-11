export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-eco-100/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-lg items-center gap-3 px-4 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-eco-500 to-emerald-600 shadow-sm">
          <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">Eco-Alert</h1>
          <p className="text-xs text-slate-500">Edukasi &amp; Pelaporan Risiko Energi</p>
        </div>
      </div>
    </header>
  )
}

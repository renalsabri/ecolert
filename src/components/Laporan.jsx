import { useState } from 'react'
import BackButton from './ui/BackButton'
import { generateUniqueCode } from '../data/mockData'

export default function Laporan({ onBack, onReportSubmit }) {
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [uniqueCode, setUniqueCode] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!location.trim() || !description.trim()) return

    const code = generateUniqueCode()
    setUniqueCode(code)
    onReportSubmit?.({ code, location, description, createdAt: new Date().toISOString() })
    setSubmitted(true)
  }

  function handleNewReport() {
    setLocation('')
    setDescription('')
    setSubmitted(false)
    setUniqueCode('')
  }

  if (submitted) {
    return (
      <div>
        <BackButton onClick={onBack} />

        <div className="card-surface text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-eco-100">
            <svg className="h-8 w-8 text-eco-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-900">Laporan Terkirim!</h2>
          <p className="mt-2 text-sm text-slate-500">
            Simpan kode unik di bawah untuk mengecek status laporan Anda.
          </p>

          <div className="my-6 rounded-2xl border-2 border-dashed border-eco-300 bg-eco-50 px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-wider text-eco-600">Kode Unik</p>
            <p className="mt-1 font-mono text-2xl font-bold tracking-widest text-eco-800">{uniqueCode}</p>
          </div>

          <p className="text-xs text-slate-400">
            Laporan Anda bersifat anonim. Tidak ada data pribadi yang disimpan.
          </p>
        </div>

        <div className="mt-4 flex gap-3">
          <button type="button" onClick={handleNewReport} className="btn-secondary flex-1">
            Buat Laporan Baru
          </button>
          <button type="button" onClick={onBack} className="btn-primary flex-1">
            Kembali ke Menu
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <BackButton onClick={onBack} />

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Buat Laporan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Laporkan potensi bahaya secara anonim. Isi formulir di bawah ini.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="card-surface space-y-4">
          <div>
            <label htmlFor="location" className="mb-1.5 block text-sm font-medium text-slate-700">
              Lokasi Kejadian
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Contoh: Jl. Energi No. 12, Kel. Green Valley"
              className="input-field"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-slate-700">
              Deskripsi Bahaya
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan kondisi yang Anda amati: bau, asap, kebocoran, suara aneh, dll."
              rows={4}
              className="input-field resize-none"
              required
            />
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <span className="mt-0.5 shrink-0">🔒</span>
          <p>Laporan sepenuhnya anonim. Tidak perlu login atau data pribadi.</p>
        </div>

        <button type="submit" className="btn-primary w-full">
          Kirim Laporan
        </button>
      </form>
    </div>
  )
}

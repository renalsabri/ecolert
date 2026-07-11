import { useState } from 'react'
import BackButton from './ui/BackButton'
import { getMockStatusForCode } from '../data/mockData'

export default function CekStatusLaporan({ onBack, reports = [] }) {
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)

  function handleSearch(e) {
    e.preventDefault()
    const trimmed = code.trim().toUpperCase()
    if (!trimmed) return

    const localReport = reports.find((r) => r.code.toUpperCase() === trimmed)
    if (localReport) {
      setResult({
        ...getMockStatusForCode(trimmed),
        code: trimmed,
        location: localReport.location,
        isLocal: true,
      })
      setNotFound(false)
      return
    }

    if (trimmed.startsWith('EA-') && trimmed.length >= 7) {
      setResult({ ...getMockStatusForCode(trimmed), code: trimmed })
      setNotFound(false)
    } else {
      setResult(null)
      setNotFound(true)
    }
  }

  return (
    <div>
      <BackButton onClick={onBack} />

      <div className="mb-5">
        <h2 className="text-xl font-bold text-slate-900">Cek Status Laporan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Masukkan kode unik laporan Anda untuk melihat tanggapan petugas.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mb-5 space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setNotFound(false)
            }}
            placeholder="EA-XXXX-XXXX"
            className="input-field font-mono uppercase"
          />
          <button type="submit" className="btn-primary shrink-0 px-6">
            Cari
          </button>
        </div>
      </form>

      {notFound && (
        <div className="card-surface border-red-100 bg-red-50 text-center">
          <p className="text-sm font-medium text-red-700">Kode tidak ditemukan</p>
          <p className="mt-1 text-xs text-red-500">Pastikan kode yang Anda masukkan benar.</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="card-surface">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Kode Laporan</p>
                <p className="font-mono text-lg font-bold text-slate-900">{result.code}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${result.statusColor}`}>
                {result.status}
              </span>
            </div>

            {result.location && (
              <p className="mb-3 text-sm text-slate-500">
                📍 {result.location}
              </p>
            )}

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-eco-100 text-sm">
                  👤
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{result.expert}</p>
                  <p className="text-xs text-slate-400">Diperbarui: {result.updatedAt}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">{result.message}</p>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400">
            Tip: Kode yang berakhiran &quot;A&quot; menampilkan status &quot;Ditanggapi&quot;, berakhiran &quot;Z&quot; menampilkan &quot;Selesai&quot;.
          </p>
        </div>
      )}

      {!result && !notFound && (
        <div className="card-surface text-center text-slate-400">
          <svg className="mx-auto mb-3 h-12 w-12 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-sm">Masukkan kode unik untuk melihat status</p>
        </div>
      )}
    </div>
  )
}

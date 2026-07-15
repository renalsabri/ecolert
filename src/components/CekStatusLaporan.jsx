import { useState } from 'react';
import { supabase } from '../lib/supabase';

// 1. Tambahkan prop { onBack } di dalam kurung fungsi ini
export default function CekStatusLaporan({ onBack }) {
  const [inputKode, setInputKode] = useState('');
  const [laporan, setLaporan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCekStatus = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setLaporan(null);

    // Fetch dari Supabase berdasarkan kode unik
    const { data, error } = await supabase
      .from('laporan')
      .select('*')
      .eq('kode_laporan', inputKode.toUpperCase())
      .single(); // Ambil 1 baris data saja

    if (error || !data) {
      setErrorMsg('Laporan tidak ditemukan. Pastikan kode yang dimasukkan benar.');
    } else {
      setLaporan(data);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md mt-10">
      
      {/* 2. Posisikan tombol kembali di sini, di atas judul */}
      <button 
        onClick={onBack}
        className="mb-5 flex items-center text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali
      </button>

      <h2 className="text-2xl font-bold text-blue-700 mb-4">Cek Status Laporan</h2>
      
      <form onSubmit={handleCekStatus} className="flex gap-2">
        <input
          type="text"
          placeholder="Masukkan Kode Laporan..."
          value={inputKode}
          onChange={(e) => setInputKode(e.target.value)}
          required
          className="flex-1 p-3 border border-gray-300 rounded uppercase font-bold tracking-widest focus:ring-2 focus:ring-blue-500"
        />
        <button 
          type="submit" 
          disabled={loading}
          className="px-6 bg-green-600 text-white font-bold rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Mencari...' : 'Cari'}
        </button>
      </form>

      {errorMsg && <p className="mt-4 text-red-500 font-semibold">{errorMsg}</p>}

      {/* Pembungkus utama data laporan */}
      {laporan && (
        <div className="mt-6 p-4 border border-blue-200 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <span className="text-gray-500 text-sm">Kode: {laporan.kode_laporan}</span>
            <span className="px-3 py-1 bg-yellow-200 text-yellow-800 text-xs font-bold rounded-full">
              {laporan.status}
            </span>
          </div>
          <h3 className="font-bold text-gray-800">Lokasi:</h3>
          <p className="text-gray-700 mb-2">{laporan.lokasi}</p>
          <h3 className="font-bold text-gray-800">Deskripsi:</h3>
          <p className="text-gray-700 text-sm">{laporan.deskripsi}</p>
          
          {/* Posisi yang BENAR: di dalam kurung kurawal laporan && */}
          {laporan.tanggapan && (
            <div className="mt-4 p-3 bg-white border-l-4 border-green-500 shadow-sm rounded">
              <h3 className="font-bold text-green-700 text-sm">Tanggapan & Hasil Penindakan:</h3>
              <p className="text-gray-700 text-sm mt-1">{laporan.tanggapan}</p>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-4">Dibuat pada: {new Date(laporan.created_at).toLocaleString('id-ID')}</p>
        </div>
      )}
    </div>
  );
}
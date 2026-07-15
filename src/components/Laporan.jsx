import { useState } from 'react';
import { supabase } from '../lib/supabase';

// Tambahkan prop onBack di sini
export default function Laporan({ onBack }) {
  const [deskripsi, setDeskripsi] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [loading, setLoading] = useState(false);
  const [kodeUnik, setKodeUnik] = useState(null);

  // Fungsi pembuat kode unik 6 karakter acak
  const generateKode = () => Math.random().toString(36).substring(2, 8).toUpperCase();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const kode = generateKode();

    // Insert ke Supabase
    const { error } = await supabase
      .from('laporan')
      .insert([
        { kode_laporan: kode, deskripsi, lokasi }
      ]);

    if (error) {
      alert('Gagal mengirim laporan: ' + error.message);
    } else {
      setKodeUnik(kode);
      setDeskripsi('');
      setLokasi('');
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md mt-10">
      
      {/* Tombol Kembali (Atas) */}
      <button 
        onClick={onBack}
        className="mb-5 flex items-center text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali
      </button>

      <h2 className="text-2xl font-bold text-blue-700 mb-4">Buat Laporan Bahaya</h2>
      
      {kodeUnik ? (
        <div className="p-5 bg-green-50 border border-green-200 text-green-800 rounded-lg text-center shadow-sm">
          <p className="font-semibold">Laporan berhasil dikirim!</p>
          <p className="mt-3 text-sm">Kode Laporan Anda:</p>
          <h3 className="text-4xl font-black tracking-widest mt-1 text-green-700">{kodeUnik}</h3>
          <p className="text-sm mt-3 text-red-500 font-semibold bg-red-50 py-2 rounded">
            Simpan kode ini untuk mengecek status laporan!
          </p>
          
          {/* Tombol Aksi di Layar Sukses */}
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <button 
              onClick={onBack} 
              className="px-4 py-2 bg-gray-600 text-white font-semibold rounded hover:bg-gray-700 transition"
            >
              Kembali ke Beranda
            </button>
            <button 
              onClick={() => setKodeUnik(null)} 
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
            >
              Buat Laporan Baru
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <textarea
            placeholder="Deskripsikan potensi bahaya (contoh: Bau gas menyengat di pipa nomor 3)"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            rows="4"
          />
          <input
            type="text"
            placeholder="Lokasi kejadian"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="p-3 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? 'Mengirim...' : 'Kirim Laporan'}
          </button>
        </form>
      )}
    </div>
  );
}
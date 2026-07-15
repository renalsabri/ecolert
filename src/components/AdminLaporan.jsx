import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function AdminLaporan({ onBack }) {
  const [daftarLaporan, setDaftarLaporan] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State untuk otentikasi sederhana
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');

  // State untuk form update
  const [selectedId, setSelectedId] = useState(null);
  const [status, setStatus] = useState('');
  const [tanggapan, setTanggapan] = useState('');

  // Ambil semua data laporan saat komponen dimuat DAN jika sudah login
  useEffect(() => {
    if (isAuthenticated) {
      fetchLaporan();
    }
  }, [isAuthenticated]);

  const fetchLaporan = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('laporan')
      .select('*')
      .order('created_at', { ascending: false }); // Urutkan dari yang terbaru

    if (!error && data) {
      setDaftarLaporan(data);
    }
    setLoading(false);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    const { error } = await supabase
      .from('laporan')
      .update({ status: status, tanggapan: tanggapan })
      .eq('id', selectedId);

    if (error) {
      alert('Gagal memperbarui: ' + error.message);
    } else {
      alert('Laporan berhasil diperbarui!');
      setSelectedId(null);
      fetchLaporan(); // Refresh data setelah update
    }
  };

  // TAMPILAN LOGIN PIN ADMIN
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center mt-10">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-6 text-center text-gray-800">Masukkan PIN Admin</h2>
          <input 
            type="password" 
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg w-full mb-6 text-center tracking-[0.5em] focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="******"
          />
          <div className="flex gap-3">
            <button 
              onClick={onBack} 
              className="w-full p-2 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200 transition"
            >
              Batal
            </button>
            <button 
              onClick={() => {
                if (pin === '123456') setIsAuthenticated(true); // Anda dapat mengganti PIN ini
                else alert('PIN Salah!');
              }} 
              className="w-full p-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Masuk
            </button>
          </div>
        </div>
      </div>
    );
  }

  // TAMPILAN DASHBOARD ADMIN
  return (
    <div className="max-w-4xl mx-auto mt-4">
      
      {/* Tombol Kembali / Logout Admin */}
      <button 
        onClick={onBack}
        className="mb-5 flex items-center text-sm font-semibold text-gray-500 hover:text-red-600 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Keluar dari Admin
      </button>

      <h2 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Admin - Kelola Laporan</h2>

      {loading ? (
        <p className="text-gray-500 font-medium">Memuat data laporan...</p>
      ) : (
        <div className="grid gap-4">
          {daftarLaporan.length === 0 && <p className="text-gray-500">Belum ada laporan yang masuk.</p>}
          {daftarLaporan.map((lap) => (
            <div key={lap.id} className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-1">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 text-xs font-bold rounded">Kode: {lap.kode_laporan}</span>
                <span className={`ml-2 px-2 py-1 text-xs font-bold rounded ${lap.status === 'Selesai' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {lap.status}
                </span>
                <p className="font-bold text-gray-800 mt-2">Lokasi: {lap.lokasi}</p>
                <p className="text-gray-600 text-sm mt-1">{lap.deskripsi}</p>
                
                {lap.tanggapan && (
                  <div className="mt-3 p-3 bg-gray-50 border-l-4 border-green-500 rounded text-sm">
                    <strong>Tanggapan Admin:</strong> {lap.tanggapan}
                  </div>
                )}
                
                <p className="text-xs text-gray-400 mt-3">Dilaporkan pada: {new Date(lap.created_at).toLocaleString('id-ID')}</p>
              </div>

              {/* Tombol Buka Form Update */}
              <div className="flex items-center">
                <button 
                  onClick={() => {
                    setSelectedId(lap.id);
                    setStatus(lap.status);
                    setTanggapan(lap.tanggapan || '');
                  }}
                  className="px-4 py-2 bg-gray-800 text-white text-sm font-semibold rounded-lg hover:bg-gray-700 transition"
                >
                  Tindak Lanjut
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal / Form Update Sederhana */}
      {selectedId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Tindak Lanjut Laporan</h3>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Status Laporan</label>
                <select 
                  value={status} 
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Menunggu Tinjauan">Menunggu Tinjauan</option>
                  <option value="Sedang Diproses">Sedang Diproses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Hasil / Tanggapan</label>
                <textarea 
                  value={tanggapan}
                  onChange={(e) => setTanggapan(e.target.value)}
                  rows="3"
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tuliskan tindakan yang telah dilakukan..."
                />
              </div>

              <div className="flex justify-end gap-2 mt-4">
                <button 
                  type="button" 
                  onClick={() => setSelectedId(null)}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
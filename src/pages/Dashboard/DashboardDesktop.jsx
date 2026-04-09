import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import { useUser } from "../../context/UserContext"; // ✅ Import useUser

const DonutChart = ({ percent }) => {
  const r = 40, cx = 50, cy = 50;
  const circ = 2 * Math.PI * r;
  const filled = (percent / 100) * circ;
  return (
    <svg width="100" height="100" viewBox="0 0 100 100">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#D9D9D9" strokeWidth="12"/>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#34D399" strokeWidth="12"
        strokeDasharray={`${filled} ${circ}`} strokeLinecap="round" transform="rotate(-90 50 50)"/>
      <text x="50" y="47" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#000">{percent}%</text>
      <text x="50" y="61" textAnchor="middle" fontSize="9" fill="#555">Complete</text>
    </svg>
  );
};

export default function DashboardDesktop() {
  const navigate = useNavigate();
  const { user } = useUser(); // ✅ Ambil data user dari context

  // ✅ Tampilkan nama user dari context, fallback ke "Pengguna" jika belum login
  const displayName = user?.name || 'Pengguna';

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FBF9F9' }}>
      <Sidebar />
      <div className="flex-1 pt-8 px-8 pb-8">

        {/* ✅ Nama user dari context */}
        <span className="block text-[#000000] text-[32px] font-bold mb-5">
          Selamat Datang, {displayName}!
        </span>

        {/* Progres Belajar - tanpa Quiz Harian */}
        <div className="flex gap-5 mb-6">
          <div className="bg-white rounded-2xl p-5 flex-1" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <span className="block text-[#000000] text-base font-semibold mb-4">Progres Belajar</span>
            <div className="flex items-center gap-6">
              <div className="shrink-0"><DonutChart percent={75} /></div>
              <div className="flex flex-col gap-4 flex-1">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#000000] text-sm">Modul Selesai</span>
                    <span className="text-[#000000] text-xs">12/16</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: '#D9D9D9' }}>
                    <div className="h-1.5 rounded-full" style={{ width: '75%', backgroundColor: '#34D399' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#000000] text-sm">Kuis Selesai</span>
                    <span className="text-[#000000] text-xs">8/12</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: '#D9D9D9' }}>
                    <div className="h-1.5 rounded-full" style={{ width: '66%', backgroundColor: '#34D399' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ✅ Quiz Harian dihapus sesuai permintaan */}
        </div>

        {/* Module Terbaru */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-[#000000] text-base font-semibold">Module Terbaru</span>
          <span style={{ color: '#34D399' }} className="text-sm cursor-pointer"
            onClick={() => navigate('/learning')}>Lihat Semua →</span>
        </div>

        <div className="flex gap-4">
          {[
            { img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/fhzoi9up_expires_30_days.png", title: "Manejemen Utang", desc: "Pelajari cara mengelola dan mengurangi utang secara efektif", progress: 60 },
            { img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/a2ueajmk_expires_30_days.png", title: "Dasar Investasi", desc: "Pahami konsep dasar investasi untuk masa depan yang lebih baik", progress: 30 },
            { img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/7dfgiz02_expires_30_days.png", title: "Dasar Penganggaran", desc: "Buat dan kelola anggaran bulanan dengan mudah", progress: 0 },
          ].map((mod, i) => (
            <div key={i} className="flex-1 bg-white rounded-2xl p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="flex items-center gap-2 mb-2">
                <img src={mod.img} className="w-[36px] h-[36px] rounded-xl object-fill" alt={mod.title}/>
                <span className="text-[#000000] text-sm font-semibold">{mod.title}</span>
              </div>
              <span className="block text-xs mb-3" style={{ color: '#555' }}>{mod.desc}</span>
              <div className="flex justify-between mb-1">
                <span className="text-xs text-[#000000]">Progress</span>
                <span className="text-xs text-[#000000]">{mod.progress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: '#D9D9D9' }}>
                <div className="h-1.5 rounded-full" style={{ width: `${mod.progress}%`, backgroundColor: '#34D399' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

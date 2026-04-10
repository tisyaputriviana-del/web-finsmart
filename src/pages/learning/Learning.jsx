import React from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";

const modules = [
  {
    img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/fhzoi9up_expires_30_days.png",
    title: "Manejemen Utang",
    desc: "Pelajari cara mengelola dan mengurangi utang secara efektif",
    progress: 60,
    pelajaran: 8,
    jam: 2,
    status: "Sedang Berlanjut",
    path: "/learning/manejemen-hutang"
  },
  {
    img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/a2ueajmk_expires_30_days.png",
    title: "Dasar Investasi",
    desc: "Pahami konsep dasar investasi untuk masa depan yang lebih baik",
    progress: 30,
    pelajaran: 10,
    jam: 3,
    status: "Sedang Berlanjut",
    path: "/learning/dasar-investasi"
  },
  {
    img: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/7dfgiz02_expires_30_days.png",
    title: "Dasar Penganggaran",
    desc: "Buat dan kelola anggaran bulanan dengan mudah",
    progress: 0,
    pelajaran: 10,
    jam: 1.5,
    status: "Belum Dimulai",
    path: "/learning/dasar-penganggaran"
  },
];

export default function Learning() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FBF9F9' }}>
      <Sidebar />

      <div className="flex-1 pt-8 px-8 pb-8">
        <div className="flex items-center gap-3 mb-6">
          <img
            src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/xxw8tj51_expires_30_days.png"
            className="w-9 h-9 rounded-full object-fill"
            alt="avatar"
          />
          <div>
            <h1 className="text-[28px] font-bold text-[#000000]">Learning Modules</h1>
            <p className="text-xs text-gray-500">Berbagai modul pembelajaran untuk meningkatkan literasi finansial Anda</p>
          </div>
        </div>

        <div className="flex gap-4">
          {modules.map((mod, i) => (
            <div key={i} className="flex-1 bg-white rounded-2xl p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="flex items-center gap-2 mb-2">
                <img src={mod.img} className="w-[36px] h-[36px] rounded-xl object-fill" alt={mod.title} />
                <span className="text-sm font-semibold text-[#000000]">{mod.title}</span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{mod.desc}</p>
              <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                <span>📖 {mod.pelajaran} Pelajaran</span>
                <span>🕐 {mod.jam} Jam</span>
              </div>
              <div className="flex justify-between mb-1">
                <span className="text-xs text-[#000000]">Progress</span>
                <span className="text-xs text-[#000000]">{mod.progress}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full mb-3" style={{ backgroundColor: '#D9D9D9' }}>
                <div
                  className="h-1.5 rounded-full"
                  style={{ width: `${mod.progress}%`, backgroundColor: '#34D399' }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className="text-xs px-2 py-1 rounded-full"
                  style={{
                    backgroundColor: mod.progress > 0 ? '#E5E3FF' : '#F0F0F0',
                    color: mod.progress > 0 ? '#5934D3' : '#888'
                  }}
                >
                  {mod.status}
                </span>
                <button
                  className="text-xs px-4 py-1.5 rounded-full border-0 cursor-pointer font-semibold"
                  style={{ backgroundColor: '#34D399', color: '#FFFFFF' }}
                  onClick={() => navigate(mod.path)}
                >
                  Mulai
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
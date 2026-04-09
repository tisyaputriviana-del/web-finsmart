import React from "react";
import Sidebar from "../../components/Sidebar";
import { useUser } from "../../context/UserContext"; // ✅ Import useUser

const ProfileDesktop = () => {
  const { user } = useUser(); // ✅ Ambil data user dari context

  // ✅ Inisial avatar dari nama user
  const getInitials = (name) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  };

  const stats = [
    { value: "12/16", label: "Modul Selesai" },
    { value: "8",     label: "Kuis Selesai" },
    { value: "88.5%", label: "Rata-rata Skor" },
    { value: "3/6",   label: "Badge Diperoleh" },
  ];

  const badges = [
    { icon: "📋", color: "#4A90D9", label: "Pembelajar Keuangan",  desc: "Selesaikan 5 modul pembelajaran",                      date: "Diperoleh: 15 Maret 2026", diperoleh: true  },
    { icon: "🏆", color: "#FFC107", label: "Master Quiz",           desc: "Dapatkan skor 90% atau lebih di 1 kuis",               date: "Diperoleh: 20 Maret 2026", diperoleh: true  },
    { icon: "⚡", color: "#E91E63", label: "Pembelajar Cepat",      desc: "Selesaikan modul dalam 1 minggu",                      date: "Diperoleh: 10 Maret 2026", diperoleh: true  },
    { icon: "©️", color: "#4DC57F", label: "Profesional Investasi", desc: "Selesaikan semua modul investasi",                     date: "Belum diperoleh",          diperoleh: false },
    { icon: "⭐", color: "#F28E03", label: "Skor Sempurna",         desc: "Dapatkan skor 100% di kuis",                          date: "Belum diperoleh",          diperoleh: false },
    { icon: "🎖️", color: "#F44336", label: "Berdedikasi",           desc: "Selesaikan kuis harian selama 30 hari berturut-turut", date: "Belum diperoleh",          diperoleh: false },
  ];

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#F5F5F5' }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto" style={{ padding: '20px 24px' }}>

        <h1 style={{ fontSize: '22px', fontWeight: 'bold', color: '#000', marginBottom: '2px' }}>Profile</h1>
        <p style={{ fontSize: '11px', color: '#888', marginBottom: '12px' }}>Lihat pencapaian dan riwayat pembelajaran Anda</p>

        {/* ✅ User Info dari context */}
        <div style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '12px 16px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '50%', backgroundColor: '#34D399', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '13px', fontWeight: 'bold', flexShrink: 0 }}>
            {getInitials(user?.name)}
          </div>
          <div style={{ flex: 1 }}>
            {/* ✅ Nama dari context */}
            <p style={{ fontSize: '13px', fontWeight: 'bold', color: '#000', margin: 0 }}>{user?.name || 'Pengguna'}</p>
            {/* ✅ Email dari context */}
            <p style={{ fontSize: '11px', color: '#888', margin: 0 }}>{user?.email || '-'}</p>
            <p style={{ fontSize: '10px', color: '#aaa', margin: 0 }}>Bergabung sejak Januari 2024</p>
          </div>
          <button style={{ fontSize: '11px', padding: '5px 12px', borderRadius: '8px', border: '1px solid #E0E0E0', backgroundColor: '#fff', cursor: 'pointer' }}>
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '10px' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '10px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
              <strong style={{ display: 'block', fontSize: '16px', fontWeight: 'bold', color: '#000' }}>{s.value}</strong>
              <span style={{ fontSize: '10px', color: '#888' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Badge & Achievement */}
        <div style={{ backgroundColor: '#fff', borderRadius: '14px', padding: '12px 16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: '13px', fontWeight: 'bold', color: '#000', margin: '0 0 2px 0' }}>Badge & Achievement</p>
          <p style={{ fontSize: '10px', color: '#888', margin: '0 0 10px 0' }}>Kumpulkan badge dengan menyelesaikan modul dan kuis</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {badges.map((badge, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', backgroundColor: '#F8F8F8', borderRadius: '10px', padding: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: badge.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', flexShrink: 0 }}>
                  {badge.icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: '11px', fontWeight: 'bold', color: '#000', margin: '0 0 1px 0' }}>{badge.label}</p>
                  <p style={{ fontSize: '10px', color: '#888', margin: '0 0 2px 0' }}>{badge.desc}</p>
                  <p style={{ fontSize: '10px', color: badge.diperoleh ? '#34D399' : '#999', margin: 0 }}>
                    {badge.diperoleh ? '🏆 ' : '🔒 '}{badge.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default ProfileDesktop;

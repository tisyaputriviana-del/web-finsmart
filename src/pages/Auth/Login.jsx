import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import styles from "./Login.module.css"; // ✅ Tambahkan ini untuk memanggil CSS

// ✅ Icon mata terbuka (password terlihat)
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

// ✅ Icon mata tertutup (password tersembunyi)
const EyeOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
    fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  // ✅ Logika Pemanggilan PHP (API)
  const handleSignIn = async () => {
    if (!email || !password) {
      setError("Email dan password harus diisi!");
      return;
    }

    try {
      const response = await fetch('http://localhost/finsmart-api/login.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      if (data.status === "success") {
        setError('');
        // Menyimpan data lengkap user dari database ke context
        login({
          id: data.user.id,
          name: data.user.full_name,
          email: data.user.email,
          phone: data.user.phone
        });
        navigate('/dashboard');
      } else {
        setError(data.message || "Email atau password salah!");
      }
    } catch (err) {
      setError("Gagal terhubung ke server. Pastikan XAMPP menyala.");
      console.error("Login Error:", err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSignIn();
  };

  return (
    // Gunakan template literal jika ingin menggabungkan Tailwind + CSS Module
    <div className={`flex min-h-screen ${styles.loginPage}`}> 

      {/* ===== KIRI - Hijau ===== */}
      <div className="flex flex-col justify-between p-10 flex-1"
        style={{ backgroundColor: '#34D399' }}>
        <div className="flex items-center gap-2">
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/xxw8tj51_expires_30_days.png"
            className="w-12 h-12 object-fill rounded-full" alt="Logo"/>
          <span className="text-[28px] font-bold">
            <span style={{ color: '#384DB8' }}>Fin</span>
            <span style={{ color: '#FFC107' }}>Smart</span>
          </span>
        </div>
        <div>
          <h2 className="text-white text-[36px] font-bold mb-4">Selamat Datang<br />Kembali!</h2>
          <p className="text-white text-base mb-10" style={{ opacity: 0.9 }}>
            Lanjutkan perjalanan literasi<br />keuangan digital anda<br />bersama SmartFin
          </p>
          <div className="flex flex-col gap-5">
            {[
              { icon: "🏅", title: "Progres Tersimpan", desc: "Lanjutkan dari terakhir kali Anda belajar" },
              { icon: "📈", title: "Analisis Personal", desc: "Lihat statistik pembelajaran Anda" },
              { icon: "🎓", title: "Sertifikat Digital", desc: "Raih sertifikat untuk setiap pencapaian" },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0">
                  <span className="text-lg">{f.icon}</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{f.title}</p>
                  <p className="text-white text-xs" style={{ opacity: 0.85 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div></div>
      </div>

      {/* ===== KANAN - Form Login ===== */}
      <div className="flex flex-col justify-center bg-white p-10" style={{ width: '480px', minWidth: '400px' }}>
        <div className="flex items-center gap-2 mb-8">
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/xxw8tj51_expires_30_days.png"
            className="w-9 h-9 object-fill rounded-full" alt="Logo"/>
          <span className="text-lg font-bold">
            <span style={{ color: '#384DB8' }}>Fin</span>
            <span style={{ color: '#FFC107' }}>Smart</span>
          </span>
        </div>

        <h1 className="text-[26px] font-bold text-black mb-1">Sign In</h1>
        <p className="text-gray-500 text-sm mb-6">Masuk ke akun anda untuk melanjutkan</p>

        {error && (
          <div className="mb-4 px-4 py-2 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
            {error}
          </div>
        )}

        <label className="text-sm font-semibold text-black mb-1 block">Email Address</label>
        <div className="flex items-center border rounded-xl px-3 py-2.5 mb-4 gap-2"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9' }}>
          <span className="text-gray-400">✉️</span>
          <input
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none text-sm bg-transparent text-black"/>
        </div>

        <label className="text-sm font-semibold text-black mb-1 block">Password</label>
        <div className="flex items-center border rounded-xl px-3 py-2.5 mb-3 gap-2"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9' }}>
          <span className="text-gray-400">🔒</span>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Masukan password Anda"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none text-sm bg-transparent text-black"/>
          <span className="cursor-pointer flex items-center" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </span>
        </div>

        <div className="flex items-center justify-between mb-5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4"/>
            <span className="text-sm text-black">Ingat saya</span>
          </label>
          <span className="text-sm cursor-pointer" style={{ color: '#448AFF' }}>Lupa Password?</span>
        </div>

        <button onClick={handleSignIn}
          className="w-full py-3 rounded-xl text-white text-sm font-bold mb-4 border-0 cursor-pointer hover:opacity-90 transition-all"
          style={{ backgroundColor: '#34D399' }}>
          Sign In
        </button>

        <p className="text-center text-sm text-black mb-5">
          Belum punya akun?{' '}
          <span className="font-bold cursor-pointer" style={{ color: '#34D399' }}
            onClick={() => navigate('/register')}>Daftar sekarang</span>
        </p>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px" style={{ backgroundColor: '#E0E0E0' }}></div>
          <span className="text-xs text-gray-400">Atau masuk dengan</span>
          <div className="flex-1 h-px" style={{ backgroundColor: '#E0E0E0' }}></div>
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border cursor-pointer hover:bg-gray-50 transition-all"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/a8hybcgu_expires_30_days.png"
            className="w-5 h-5 object-fill" alt="Google"/>
          <span className="text-sm font-semibold text-black">Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import styles from "./Register.module.css"; // ✅ Tambahkan pemanggilan CSS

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

export default function Register() {
  const navigate = useNavigate();
  const { login } = useUser(); // Gunakan login dari context untuk set user setelah daftar
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  // ✅ LOGIKA PEMANGGILAN PHP (API)
  const handleRegister = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      setError("Harap isi semua field yang wajib!");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Format email tidak valid!");
      return;
    }
    if (password.length < 8) {
      setError("Password minimal 8 karakter!");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password dan konfirmasi password tidak cocok!");
      return;
    }
    if (!agree) {
      setError("Harap setujui Syarat & Ketentuan terlebih dahulu!");
      return;
    }

    try {
      const response = await fetch('http://localhost/finsmart-api/register.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: fullName,
          email: email,
          phone: phone,
          password: password
        })
      });

      const data = await response.json();

      if (data.status === "success") {
        setError('');
        alert("Registrasi Berhasil! Silakan Login.");
        navigate('/login');
      } else {
        setError(data.message || "Registrasi gagal, email mungkin sudah terdaftar.");
      }
    } catch (err) {
      setError("Gagal terhubung ke server. Pastikan Apache & MySQL menyala.");
      console.error("Register Error:", err);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleRegister();
  };

  return (
    <div className={`flex min-h-screen ${styles.registerPage}`}>

      {/* ===== KIRI - Hijau ===== */}
      <div className="flex flex-col justify-between p-10 flex-1" style={{ backgroundColor: '#34D399' }}>
        <div className="flex items-center gap-2">
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/xxw8tj51_expires_30_days.png"
            className="w-12 h-12 object-fill rounded-full" alt="Logo"/>
          <span className="text-[28px] font-bold">
            <span style={{ color: '#384DB8' }}>Fin</span>
            <span style={{ color: '#FFC107' }}>Smart</span>
          </span>
        </div>
        <div>
          <h2 className="text-white text-[36px] font-bold mb-4">Mulai Perjalanan Literasi<br />Keuangan Anda</h2>
          <p className="text-white text-base mb-10" style={{ opacity: 0.9 }}>
            Bergabunglah dengan ribuan<br />pengguna yang telah<br />meningkatkan finansial mereka<br />bersama SmartFin.
          </p>
          <div className="flex flex-col gap-5">
            {[
              { icon: "📚", title: "Modul Pembelajaran", desc: "Akses ke puluhan modul keuangan berkualitas" },
              { icon: "🏆", title: "Badges dan sertifikat", desc: "Dapatkan pengakuan atas pencapaian Anda" },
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

      {/* ===== KANAN - Form Register ===== */}
      <div className="flex flex-col justify-center bg-white p-10 overflow-y-auto" style={{ width: '480px', minWidth: '400px' }}>
        <div className="flex items-center gap-2 mb-5">
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/xxw8tj51_expires_30_days.png"
            className="w-9 h-9 object-fill rounded-full" alt="Logo"/>
          <span className="text-lg font-bold">
            <span style={{ color: '#384DB8' }}>Fin</span>
            <span style={{ color: '#FFC107' }}>Smart</span>
          </span>
        </div>

        <h1 className="text-[24px] font-bold text-black mb-1">Create Account</h1>
        <p className="text-gray-500 text-sm mb-4">Daftar untuk memulai pembelajaran finansial anda</p>

        {error && (
          <div className="mb-4 px-4 py-2 rounded-xl text-sm text-red-600 bg-red-50 border border-red-200">
            {error}
          </div>
        )}

        {[
          { label: 'Full Name', icon: '👤', type: 'text', placeholder: 'Masukan nama lengkap Anda', value: fullName, onChange: setFullName },
          { label: 'Email Address', icon: '✉️', type: 'email', placeholder: 'nama@gmail.com', value: email, onChange: setEmail },
          { label: 'Phone Number', icon: '📞', type: 'tel', placeholder: 'Xxxxxxxx', value: phone, onChange: setPhone },
        ].map((field, i) => (
          <div key={i}>
            <label className="text-xs font-semibold text-black mb-1 block">{field.label}</label>
            <div className="flex items-center border rounded-xl px-3 py-2.5 mb-3 gap-2"
              style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9' }}>
              <span className="text-gray-400">{field.icon}</span>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 outline-none text-sm bg-transparent text-black"/>
            </div>
          </div>
        ))}

        <label className="text-xs font-semibold text-black mb-1 block">Password</label>
        <div className="flex items-center border rounded-xl px-3 py-2.5 mb-3 gap-2"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9' }}>
          <span className="text-gray-400">🔒</span>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Minimal 8 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none text-sm bg-transparent text-black"/>
          <span className="cursor-pointer flex items-center" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </span>
        </div>

        <label className="text-xs font-semibold text-black mb-1 block">Confirm password</label>
        <div className="flex items-center border rounded-xl px-3 py-2.5 mb-3 gap-2"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#F9F9F9' }}>
          <span className="text-gray-400">🔒</span>
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Konfirmasi password anda"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 outline-none text-sm bg-transparent text-black"/>
          <span className="cursor-pointer flex items-center" onClick={() => setShowConfirm(!showConfirm)}>
            {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
          </span>
        </div>

        <label className="flex items-start gap-2 mb-4 cursor-pointer">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="w-4 h-4 mt-0.5 shrink-0"/>
          <span className="text-xs text-black">
            Saya setuju dengan{' '}
            <span className="font-semibold cursor-pointer" style={{ color: '#34D399' }}>Syarat & Ketentuan</span>
            {' '}dan{' '}
            <span className="font-semibold cursor-pointer" style={{ color: '#34D399' }}>Kebijakan Privasi</span>
          </span>
        </label>

        <button onClick={handleRegister}
          className="w-full py-3 rounded-xl text-white text-sm font-bold mb-3 border-0 cursor-pointer hover:opacity-90 transition-all"
          style={{ backgroundColor: '#34D399' }}>
          Create Account
        </button>

        <p className="text-center text-sm text-black mb-4">
          Sudah punya akun?{' '}
          <span className="font-bold cursor-pointer" style={{ color: '#34D399' }}
            onClick={() => navigate('/login')}>Sign In</span>
        </p>

        <div className="flex items-center gap-3 mb-3">
          <div className="flex-1 h-px" style={{ backgroundColor: '#E0E0E0' }}></div>
          <span className="text-xs text-gray-400">Atau daftar dengan</span>
          <div className="flex-1 h-px" style={{ backgroundColor: '#E0E0E0' }}></div>
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border cursor-pointer hover:bg-gray-50 transition-all"
          style={{ borderColor: '#E0E0E0', backgroundColor: '#FFFFFF' }}>
          <img src="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/KssvpwxTdd/a8hybcgu_expires_30_days.png"
            className="w-5 h-5 object-fill" alt="Google"/>
          <span className="text-sm font-semibold text-black">Google</span>
        </button>
      </div>
    </div>
  );
}
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./DasarPenganggaran.module.css";
import Sidebar from "../../components/Sidebar";

const pelajaranList = [
  {
    id: 1,
    judul: "Understanding Budgeting",
    subjudul: "Memahami Anggaran dengan Baik",
    tipe: "Artikel",
    konten: [
      "Penganggaran (budgeting) bukan tentang membatasi pengeluaran, melainkan memberi izin kepada uangmu untuk bekerja sesuai prioritasmu.",
      "Langkah pertama adalah memisahkan Kebutuhan (seperti makan dan sewa) dari Keinginan (seperti hiburan atau kopi kekinian).",
      "Rasio yang sehat adalah memastikan pengeluaran tetap tidak melebihi pendapatan bulanan Anda.",
    ],
  },
  {
    id: 2,
    judul: "Setting Financial Goals",
    subjudul: "Menetapkan Tujuan Keuangan",
    tipe: "Artikel",
    konten: [
      "Metode 50/30/20 adalah cara sederhana membagi pendapatan untuk kebutuhan, keinginan, dan tabungan.",
      "50% Kebutuhan: Alokasikan setengah pendapatan untuk biaya hidup esensial.",
      "30% Keinginan: Batasi gaya hidup agar tidak menggangu tabungan masa depan.",
      "20% Tabungan & Investasi: Inilah porsi untuk membangun Dana Darurat dan masa tua Anda.",
    ],
  },
  {
    id: 3,
    judul: "Building Your First Budget",
    subjudul: "Membangun Anggaran Pertama Anda",
    tipe: "Artikel",
    konten: [
      "Melacak Arus Kas adalah fondasi dari pengelolaan keuangan yang sehat.",
      "Banyak orang gagal menabung karena tidak tahu ke mana uang mereka pergi.",
      "Gunakan catatan harian selama 30 hari untuk melihat pengeluaran kecil yang sering tidak disadari.",
      "Dengan memahami arus kas, Anda memiliki kendali penuh atas masa depan finansial Anda.",
    ],
  },
];

export default function DasarPenganggaran() {
  const navigate = useNavigate();
  const [aktif, setAktif] = useState(0);
  const [selesai, setSelesai] = useState([]);

  const pelajaran = pelajaranList[aktif];
  const total = pelajaranList.length;
  const progress = Math.round(((aktif + 1) / total) * 100);

  const handleSelesai = () => {
    if (!selesai.includes(aktif)) setSelesai([...selesai, aktif]);
  };

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#FBF9F9' }}>
      <Sidebar />

      <div className="flex-1 pt-8 px-8 pb-8">
        {/* Tombol Kembali */}
        <button
          onClick={() => navigate("/learning")}
          className="flex items-center gap-2 mb-6 text-sm font-semibold"
          style={{ color: '#5934D3', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          ‹ Kembali ke Learning
        </button>

        <h1 className={styles.pageTitle}>Dasar Penganggaran</h1>

        <div className={styles.progressCard}>
          <div className={styles.progressLabel}>
            <span>Pelajaran {aktif + 1} dari {total}</span>
            <span>{progress}%</span>
          </div>
          <div className={styles.progressBarBg}>
            <div className={styles.progressBarFill} style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={styles.contentCard}>
          <h2 className={styles.lessonTitle}>{pelajaran.judul}</h2>
          <p className={styles.lessonSubtitle}>{pelajaran.subjudul}</p>
          <div className={styles.lessonBody}>
            {pelajaran.konten.map((par, i) => (
              <p key={i} className={styles.paragraph}>{par}</p>
            ))}
          </div>
        </div>

        <div className={styles.navRow}>
          <button
            className={styles.btnSecondary}
            onClick={() => setAktif(a => a - 1)}
            disabled={aktif === 0}
          >
            ‹ Sebelumnya
          </button>
          <button
            className={`${styles.btnPrimary} ${selesai.includes(aktif) ? styles.btnDone : ""}`}
            onClick={handleSelesai}
          >
            {selesai.includes(aktif) ? "✓ Selesai" : "Tandai Selesai"}
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => setAktif(a => a + 1)}
            disabled={aktif === total - 1}
          >
            Selanjutnya ›
          </button>
        </div>

        <div className={styles.daftarCard}>
          <h3 className={styles.daftarTitle}>Daftar Pelajaran</h3>
          <div className={styles.daftarList}>
            {pelajaranList.map((item, index) => (
              <button
                key={item.id}
                className={`${styles.daftarItem} ${index === aktif ? styles.daftarItemAktif : ""}`}
                onClick={() => setAktif(index)}
              >
                <div className={styles.daftarInfo}>
                  <span className={styles.daftarJudul}>{item.judul}</span>
                  <span className={styles.daftarSubjudul}>{item.subjudul}</span>
                </div>
                <span className={styles.daftarBadge}>{item.tipe}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
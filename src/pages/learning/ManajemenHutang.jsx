import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ManajemenHutang.module.css";
import Sidebar from "../../components/Sidebar";

const pelajaranList = [
  {
    id: 1,
    judul: "Understanding Debt",
    subjudul: "Memahami Utang",
    tipe: "Artikel",
    konten: [
      "Utang adalah kewajiban finansial yang harus dibayar kembali. Memahami jenis-jenis utang adalah langkah pertama dalam mengelola keuangan Anda dengan baik.",
      "Ada dua jenis utang utama: Utang produktif dan konsumtif. Utang produktif adalah utang yang digunakan untuk investasi yang dapat menghasilkan pendapatan di masa depan, seperti kredit usaha atau KPR. Sementara utang konsumtif adalah utang untuk konsumtif, seperti kredit kendaraan atau kartu kredit.",
      "Rasio utang yang sehat adalah ketika total utang Anda tidak melebihi 30% dari pendapatan bulanan. Ini memastikan Anda masih memiliki cukup dana untuk kebutuhan lain dan tabungan.",
    ],
  },
  {
    id: 2,
    judul: "Creating a Debt Payment Plan",
    subjudul: "Membuat Rencana Pembayaran Utang",
    tipe: "Video",
    konten: [
      "Langkah pertama dalam membuat rencana pembayaran utang adalah mencatat semua utang yang Anda miliki beserta bunganya.",
      "Prioritaskan pembayaran utang dengan bunga tertinggi terlebih dahulu untuk menghemat biaya bunga jangka panjang.",
      "Tetapkan anggaran bulanan khusus untuk pembayaran utang dan patuhi rencana tersebut secara konsisten.",
    ],
  },
  {
    id: 3,
    judul: "Negotiating With Creditors",
    subjudul: "Bernegosiasi Dengan Kreditur",
    tipe: "Artikel",
    konten: [
      "Komunikasi yang baik dengan kreditur dapat membantu Anda mendapatkan syarat pembayaran yang lebih fleksibel.",
      "Jangan menghindari kreditur saat mengalami kesulitan keuangan. Segera hubungi mereka dan jelaskan situasi Anda.",
      "Banyak kreditur bersedia menawarkan program restrukturisasi utang bagi nasabah yang kooperatif.",
    ],
  },
];

export default function ManajemenHutang() {
  const navigate = useNavigate();
  const [aktif, setAktif] = useState(0);
  const [selesai, setSelesai] = useState([]);

  const pelajaran = pelajaranList[aktif];
  const totalPelajaran = pelajaranList.length;
  const progress = Math.round(((aktif + 1) / totalPelajaran) * 100);

  const handleSelesai = () => {
    if (!selesai.includes(aktif)) {
      setSelesai([...selesai, aktif]);
    }
  };

  const handleNext = () => {
    if (aktif < totalPelajaran - 1) setAktif(aktif + 1);
  };

  const handlePrev = () => {
    if (aktif > 0) setAktif(aktif - 1);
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

        <h1 className={styles.pageTitle}>Manejemen Utang</h1>

        {/* Progress */}
        <div className={styles.progressCard}>
          <div className={styles.progressLabel}>
            <span>Pelajaran {aktif + 1} dari {totalPelajaran}</span>
            <span>{progress}%</span>
          </div>
          <div className={styles.progressBarBg}>
            <div
              className={styles.progressBarFill}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Konten Pelajaran */}
        <div className={styles.contentCard}>
          <h2 className={styles.lessonTitle}>{pelajaran.judul}</h2>
          <p className={styles.lessonSubtitle}>{pelajaran.subjudul}</p>
          <div className={styles.lessonBody}>
            {pelajaran.konten.map((par, i) => (
              <p key={i} className={styles.paragraph}>{par}</p>
            ))}
          </div>
        </div>

        {/* Navigasi */}
        <div className={styles.navRow}>
          <button
            className={styles.btnSecondary}
            onClick={handlePrev}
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
            onClick={handleNext}
            disabled={aktif === totalPelajaran - 1}
          >
            Selanjutnya ›
          </button>
        </div>

        {/* Daftar Pelajaran */}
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
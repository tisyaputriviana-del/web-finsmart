import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./DasarInvestasi.module.css";
import Sidebar from "../../components/Sidebar";

const pelajaranList = [
  {
    id: 1,
    judul: "What is Investment?",
    subjudul: "Apa itu Investasi?",
    tipe: "Artikel",
    konten: [
      "Investasi adalah cara untuk mengalokasikan uang dengan tujuan mendapatkan keuntungan di masa depan. Berbeda dengan menabung, investasi memiliki potensi return yang lebih tinggi namun juga resiko yang lebih besar.",
      "Prinsip dasar investasi:",
      [
        "Diversifikasi: Jangan menaruh semua telur dalam keranjang yang sama.",
        "Time in market beats timing the market: Investasi jangka panjang lebih efektif.",
        "Risk vs Return: Semakin tinggi potensi keuntungan, semakin tinggi risikonya.",
        "Pahami produk investasi sebelum berinvestasi.",
      ],
      "Rasio utang yang sehat adalah ketika total utang Anda tidak melebihi 30% dari pendapatan bulanan. Ini memastikan Anda masih memiliki cukup dana untuk kebutuhan lain dan tabungan.",
    ],
  },
  {
    id: 2,
    judul: "Types of Investment",
    subjudul: "Jenis-jenis Investasi",
    tipe: "Video",
    video: {
      placeholder: "Video Placeholder: Strategi pembayaran utang yang efektif",
      keterangan: "Video Placeholder: akan di-upload di kemudian hari",
    },
  },
];

export default function DasarInvestasi() {
  const navigate = useNavigate();
  const [aktif, setAktif] = useState(0);
  const [selesai, setSelesai] = useState([]);
  const [playing, setPlaying] = useState(false);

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

        <h1 className={styles.pageTitle}>Dasar Investasi</h1>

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

          {pelajaran.tipe === "Artikel" && (
            <div className={styles.lessonBody}>
              {pelajaran.konten.map((item, i) =>
                Array.isArray(item) ? (
                  <ul key={i} className={styles.bulletList}>
                    {item.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                ) : (
                  <p key={i} className={styles.paragraph}>{item}</p>
                )
              )}
            </div>
          )}

          {pelajaran.tipe === "Video" && (
            <div className={styles.videoWrapper}>
              <div className={styles.videoPlaceholder} onClick={() => setPlaying(!playing)}>
                <div className={styles.playBtn}>
                  {playing ? "⏸" : "▶"}
                </div>
                <p className={styles.videoLabel}>{pelajaran.video.placeholder}</p>
              </div>
              <p className={styles.videoKeterangan}>{pelajaran.video.keterangan}</p>
            </div>
          )}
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
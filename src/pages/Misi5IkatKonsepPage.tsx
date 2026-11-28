import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Settings,
  XCircle,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { CONCEPT_QUIZ_ITEMS, FACT_MYTH_ITEMS } from '../data/curriculumData';

const CONCEPT_BRANCHES = [
  {
    id: 'zat-gizi',
    title: 'Zat Gizi',
    connector: 'menyediakan',
    items: ['Karbohidrat', 'Protein', 'Lemak', 'Vitamin', 'Mineral', 'Air'],
    summary:
      'Makanan bergizi seimbang menyediakan enam zat gizi utama yang dibutuhkan tubuh untuk menghasilkan energi, mendukung pertumbuhan, memperbaiki jaringan, dan menjaga daya tahan tubuh.',
    bg: 'bg-[#FDF0C4]',
    border: 'border-[#EED88E]',
    text: 'text-[#6A5209]',
  },
  {
    id: 'isi-piringku',
    title: 'Isi Piringku',
    connector: 'pedoman porsi',
    items: ['Makanan Pokok (1/3)', 'Sayuran (1/3)', 'Lauk-Pauk (1/6)', 'Buah-Buahan (1/6)'],
    summary:
      'Isi Piringku mengatur keseimbangan porsi setiap kali makan: setengah piring berupa sayuran dan buah-buahan, setengah piring lainnya berupa makanan pokok dan lauk-pauk.',
    bg: 'bg-[#E9F3EC]',
    border: 'border-[#A7CEB4]',
    text: 'text-[#255238]',
  },
  {
    id: 'pencernaan',
    title: 'Sistem Pencernaan',
    connector: 'diolah oleh',
    items: ['Mulut', 'Kerongkongan', 'Lambung', 'Usus Halus', 'Usus Besar', 'Rektum', 'Anus'],
    summary:
      'Makanan mengalami proses pencernaan dari mulut hingga usus halus agar zat gizinya diubah menjadi bentuk sederhana, diserap tubuh, dan sisa pencernaan dikeluarkan melalui anus.',
    bg: 'bg-[#FDE4CF]',
    border: 'border-[#F2C39A]',
    text: 'text-[#874312]',
  },
  {
    id: 'kebiasaan',
    title: 'Kebiasaan Hidup Sehat',
    connector: 'didukung oleh',
    items: ['Makan beragam', 'Minum air putih', 'Menjaga kebersihan', 'Aktivitas fisik', 'Istirahat cukup'],
    summary:
      'Kebiasaan hidup sehat membantu mendukung kesehatan seluruh sistem organ tubuh, termasuk menjaga kelancaran sistem pencernaan agar tubuh tetap bugar.',
    bg: 'bg-[#EDE7F6]',
    border: 'border-[#CFC1E8]',
    text: 'text-[#4B3482]',
  },
];

const ANIMATED_SLIDES = [
  {
    title: '1. Mengapa Kita Butuh Gizi Seimbang?',
    body: 'Tubuh kita ibarat kendaraan hebat yang butuh bahan bakar dan perawatan. Gizi seimbang memberi energi, mendukung pertumbuhan, menjaga daya tahan tubuh, dan membantu organ tubuh bekerja dengan baik.',
    visual: '⚡🍎🌱',
    bg: 'bg-[#E9F3EC]',
  },
  {
    title: '2. Enam Zat Gizi Utama',
    body: 'Karbohidrat memberi tenaga utama, protein membangun tubuh, lemak menyimpan energi, vitamin dan mineral menjaga kesehatan organ, serta air mengatur suhu dan cairan tubuh.',
    visual: '🍚🐟🥑🍊🥛💧',
    bg: 'bg-[#FDF0C4]',
  },
  {
    title: '3. Aturan Mudah Isi Piringku',
    body: 'Isi 1/3 piring dengan makanan pokok, 1/6 dengan lauk-pauk, 1/3 dengan sayuran, dan 1/6 dengan buah-buahan. Lengkapi dengan minum air putih dan cuci tangan sebelum makan.',
    visual: '🍽️🥬🍌',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: '4. Perjalanan Makanan di Sistem Pencernaan',
    body: 'Makanan dikunyah di mulut → disalurkan kerongkongan → diaduk di lambung → zat gizinya diserap di usus halus → air diserap di usus besar → sisa disimpan di rektum → keluar lewat anus.',
    visual: '👄 ➡️ 🫀 ➡️ ✨',
    bg: 'bg-[#FCE4EC]',
  },
  {
    title: '5. Kebiasaan Hidup Sehat Setiap Hari',
    body: 'Konsumsi makanan beragam, minum air putih cukup, batasi gula-garam-lemak berlebih, cuci tangan pakai sabun, rutin berolahraga, dan tidur cukup.',
    visual: '🧼💧🏃😴',
    bg: 'bg-[#EDE7F6]',
  },
];

function toEmbedVideoUrl(rawUrl: string): { type: 'iframe' | 'video'; src: string } | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.hostname.includes('youtube.com') && parsed.searchParams.get('v')) {
      return {
        type: 'iframe',
        src: `https://www.youtube.com/embed/${parsed.searchParams.get('v')}`,
      };
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      if (id) return { type: 'iframe', src: `https://www.youtube.com/embed/${id}` };
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname)) {
      return { type: 'video', src: parsed.toString() };
    }
    return { type: 'iframe', src: parsed.toString() };
  } catch {
    return null;
  }
}

export const Misi5IkatKonsepPage: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();

  // Concept map branch selection
  const [activeBranchId, setActiveBranchId] = useState<string>('zat-gizi');

  // Slide-based video summary state
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVideoConfig, setShowVideoConfig] = useState(false);
  const [videoInput, setVideoInput] = useState(state.misi5.videoUrl);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  // Fact or Myth state (1 statement at a time)
  const [fmIndex, setFmIndex] = useState(0);
  const [fmChoice, setFmChoice] = useState<'Fakta' | 'Mitos' | null>(null);

  // Concept Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => {
        if (prev >= ANIMATED_SLIDES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!videoContainerRef.current) return;
    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const activeBranch = CONCEPT_BRANCHES.find((b) => b.id === activeBranchId) || CONCEPT_BRANCHES[0];
  const embedVideo = toEmbedVideoUrl(state.misi5.videoUrl);
  const currentFm = FACT_MYTH_ITEMS[fmIndex];

  const handleSaveConclusion = () => {
    updateState((prev) => ({
      ...prev,
      misi5: { ...prev.misi5, saved: true },
    }));
    markMissionComplete('i');
    setSavedNotice(true);
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 5 · Tahap I (Ikat Konsep)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Ikat Ilmuku
        </h1>
      </div>

      <NaraGuide
        pose="thinking"
        message="Wah, kamu sudah menemukan banyak petunjuk! Sekarang, mari kita satukan semua hasil penyelidikan menjadi pengetahuan yang utuh."
      />

      {/* 1. Peta Konsep Interaktif */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Peta Konsep Interaktif
          </h2>
          <p className="text-sm text-[#4A5D50] mt-1">
            Klik setiap cabang pada peta konsep untuk melihat keterkaitan antarilmu yang sudah kamu selidiki.
          </p>
        </div>

        {/* Central Hub + Connecting Lines */}
        <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 sm:p-6 space-y-6">
          <div className="flex justify-center">
            <div className="rounded-2xl bg-[#3D7A55] text-white px-6 py-4 text-center shadow-xs max-w-md">
              <p className="text-xs font-semibold text-[#DCECE1]">Topik Utama</p>
              <h3 className="font-display text-xl font-extrabold">
                Gizi Seimbang dan Kesehatan Tubuh
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONCEPT_BRANCHES.map((branch) => {
              const active = branch.id === activeBranchId;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranchId(branch.id)}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer flex flex-col gap-2 ${
                    active
                      ? `${branch.bg} ${branch.border} ring-2 ring-[#3D7A55]`
                      : 'bg-white border-[#DCE6DC] hover:bg-[#F1F6F1]'
                  }`}
                >
                  <span className="text-[11px] font-bold text-[#4A5D50] uppercase tracking-wider">
                    ↳ {branch.connector}
                  </span>
                  <h4 className={`font-display text-lg font-bold ${branch.text}`}>{branch.title}</h4>
                  <ul className="text-xs text-[#35483C] space-y-1">
                    {branch.items.map((it, i) => (
                      <li key={i}>• {it}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Selected Branch Explanation */}
          <div className={`rounded-2xl border ${activeBranch.border} ${activeBranch.bg} p-5 space-y-2`}>
            <h4 className={`font-display text-lg font-bold ${activeBranch.text}`}>
              Penjelasan Cabang: {activeBranch.title}
            </h4>
            <p className="text-[15px] text-[#1E2D24] leading-relaxed">{activeBranch.summary}</p>
          </div>
        </div>
      </section>

      {/* 2. Empat Infografis Rangkuman */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
          Infografis Rangkuman Detektif Gizi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Infografis 1 */}
          <div className="bg-white rounded-2xl border border-[#DCE6DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#6A5209]">
                1. Enam Zat Gizi & Manfaatnya
              </h3>
              <span className="text-2xl" aria-hidden="true">🥑</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              <div className="rounded-xl bg-[#FDF0C4]/60 p-2.5"><strong>Karbohidrat:</strong> Sumber energi utama</div>
              <div className="rounded-xl bg-[#FDE4CF]/60 p-2.5"><strong>Protein:</strong> Pertumbuhan & perbaikan sel</div>
              <div className="rounded-xl bg-[#EDE7F6]/60 p-2.5"><strong>Lemak:</strong> Cadangan energi & serap vitamin</div>
              <div className="rounded-xl bg-[#FCE4EC]/60 p-2.5"><strong>Vitamin:</strong> Menjaga daya tahan tubuh</div>
              <div className="rounded-xl bg-[#E9F3EC] p-2.5"><strong>Mineral:</strong> Kesehatan tulang & darah</div>
              <div className="rounded-xl bg-[#E5F2EE] p-2.5"><strong>Air:</strong> Suhu tubuh & angkut zat gizi</div>
            </div>
          </div>

          {/* Infografis 2 */}
          <div className="bg-white rounded-2xl border border-[#DCE6DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#255238]">
                2. Pembagian Porsi Isi Piringku
              </h3>
              <span className="text-2xl" aria-hidden="true">🍽️</span>
            </div>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="rounded-xl bg-[#FDF0C4] p-2.5 flex justify-between font-semibold">
                <span>Makanan Pokok (nasi, jagung, kentang)</span>
                <span>1/3 Piring</span>
              </div>
              <div className="rounded-xl bg-[#FDE4CF] p-2.5 flex justify-between font-semibold">
                <span>Lauk-Pauk (ikan, telur, tempe, tahu)</span>
                <span>1/6 Piring</span>
              </div>
              <div className="rounded-xl bg-[#E9F3EC] p-2.5 flex justify-between font-semibold">
                <span>Sayuran (bayam, wortel, kangkung)</span>
                <span>1/3 Piring</span>
              </div>
              <div className="rounded-xl bg-[#FCE4EC] p-2.5 flex justify-between font-semibold">
                <span>Buah-Buahan (pisang, pepaya, jeruk)</span>
                <span>1/6 Piring</span>
              </div>
            </div>
          </div>

          {/* Infografis 3 */}
          <div className="bg-white rounded-2xl border border-[#DCE6DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#874312]">
                3. Alur Perjalanan Makanan di Sistem Pencernaan
              </h3>
              <span className="text-2xl" aria-hidden="true">🫀</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-semibold">
              {['Mulut', 'Kerongkongan', 'Lambung', 'Usus Halus', 'Usus Besar', 'Rektum', 'Anus'].map(
                (org, idx, arr) => (
                  <React.Fragment key={org}>
                    <span className="px-2.5 py-1.5 rounded-lg bg-[#FAF8F3] border border-[#DCE6DC]">
                      {org}
                    </span>
                    {idx < arr.length - 1 && <span aria-hidden="true">→</span>}
                  </React.Fragment>
                )
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#4A5D50]">
              Makanan dicerna menjadi zat sederhana dan sebagian besar zat gizi diserap di usus halus.
            </p>
          </div>

          {/* Infografis 4 */}
          <div className="bg-white rounded-2xl border border-[#DCE6DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#4B3482]">
                4. Kebiasaan Hidup Sehat Sehari-hari
              </h3>
              <span className="text-2xl" aria-hidden="true">🏃</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#35483C]">
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">🥗 Makan makanan beragam</li>
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">💧 Minum air putih cukup</li>
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">🧼 Cuci tangan pakai sabun</li>
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">🍬 Batasi gula, garam, lemak</li>
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">⚽ Aktif berolahraga</li>
              <li className="rounded-xl bg-[#FAF8F3] p-2.5">😴 Tidur & istirahat cukup</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Video Rangkuman / Animasi Slide Interaktif */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Video & Animasi Rangkuman Pembelajaran
            </h2>
            <p className="text-sm text-[#4A5D50]">
              Putar rangkuman interaktif atau video pembelajaran yang disiapkan guru.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setVideoInput(state.misi5.videoUrl);
              setShowVideoConfig((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer self-start"
          >
            <Settings className="w-4 h-4" />
            <span>Pengaturan Tautan Video (Guru)</span>
          </button>
        </div>

        {showVideoConfig && (
          <div className="rounded-2xl bg-[#FDF0C4]/60 border border-[#EED88E] p-4 space-y-2">
            <p className="text-sm font-bold text-[#4C3A06]">
              Pengaturan Guru: Tautan Video Pembelajaran (Opsional)
            </p>
            <p className="text-xs text-[#4C3A06]">
              Masukkan tautan YouTube atau file video (.mp4). Jika dikosongkan, website akan
              menampilkan rangkuman animasi berbasis slide interaktif secara otomatis.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={videoInput}
                onChange={(e) => setVideoInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="flex-1 rounded-xl border border-[#C79A21] bg-white px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  updateState((prev) => ({
                    ...prev,
                    misi5: { ...prev.misi5, videoUrl: videoInput.trim() },
                  }));
                  setShowVideoConfig(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#3D7A55] text-white text-sm font-bold cursor-pointer"
              >
                Simpan Video
              </button>
            </div>
          </div>
        )}

        <div
          ref={videoContainerRef}
          className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] overflow-hidden"
        >
          {embedVideo ? (
            embedVideo.type === 'video' ? (
              <video src={embedVideo.src} controls className="w-full aspect-video bg-black" />
            ) : (
              <iframe
                src={embedVideo.src}
                title="Video Rangkuman Pembelajaran"
                className="w-full aspect-video border-0"
                allowFullScreen
              />
            )
          ) : (
            <div className="p-6 sm:p-8 space-y-5">
              <div className={`rounded-2xl ${ANIMATED_SLIDES[slideIdx].bg} border border-[#DCE6DC] p-6 sm:p-8 text-center space-y-4 min-h-[220px] flex flex-col items-center justify-center`}>
                <div className="text-4xl sm:text-5xl" aria-hidden="true">
                  {ANIMATED_SLIDES[slideIdx].visual}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
                  {ANIMATED_SLIDES[slideIdx].title}
                </h3>
                <p className="text-[15px] sm:text-base text-[#35483C] max-w-2xl leading-relaxed">
                  {ANIMATED_SLIDES[slideIdx].body}
                </p>
              </div>

              {/* Player controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setSlideIdx(0);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCE6DC] bg-white text-sm font-semibold text-[#35483C] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Ulangi</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {ANIMATED_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setSlideIdx(idx);
                      }}
                      className={`w-8 h-8 rounded-lg text-xs font-bold cursor-pointer ${
                        idx === slideIdx
                          ? 'bg-[#3D7A55] text-white'
                          : 'bg-white border border-[#DCE6DC] text-[#35483C]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  <span>{isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Luruskan Miskonsepsi - Fakta atau Mitos */}
      <section id="fakta-mitos" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Luruskan Miskonsepsi: Fakta atau Mitos?
            </h2>
            <p className="text-sm text-[#4A5D50]">
              Baca pernyataan berikut satu per satu, lalu tentukan apakah pernyataan tersebut Fakta atau Mitos!
            </p>
          </div>
          <span className="text-sm font-bold text-[#3D7A55] tabular-nums">
            Pernyataan {fmIndex + 1} dari {FACT_MYTH_ITEMS.length}
          </span>
        </div>

        <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-6 space-y-5">
          <p className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24] text-center">
            “{currentFm.statement}”
          </p>

          <div className="flex justify-center gap-4">
            {(['Fakta', 'Mitos'] as const).map((opt) => {
              const chosen = fmChoice === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFmChoice(opt)}
                  className={`px-7 py-3 rounded-2xl font-display font-bold text-base border transition-all cursor-pointer ${
                    chosen
                      ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                      : 'bg-white text-[#1E2D24] border-[#C5DEC9] hover:bg-[#E9F3EC]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {fmChoice && (
            <div
              className={`rounded-2xl border p-4 space-y-1 ${
                fmChoice === currentFm.answer
                  ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                  : 'bg-[#FCE4EC] border-[#F2BDCE] text-[#7D2443]'
              }`}
            >
              <p className="font-bold text-sm sm:text-base flex items-center gap-2">
                {fmChoice === currentFm.answer ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 shrink-0" />
                )}
                <span>
                  {fmChoice === currentFm.answer
                    ? `Benar! Jawabannya adalah ${currentFm.answer}.`
                    : `Kurang tepat. Jawaban yang benar adalah ${currentFm.answer}.`}
                </span>
              </p>
              <p className="text-sm">{currentFm.explanation}</p>
            </div>
          )}

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              disabled={fmIndex === 0}
              onClick={() => {
                setFmIndex((i) => i - 1);
                setFmChoice(null);
              }}
              className="px-4 py-2 rounded-xl border border-[#DCE6DC] bg-white disabled:opacity-40 text-sm font-semibold cursor-pointer"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={fmIndex === FACT_MYTH_ITEMS.length - 1}
              onClick={() => {
                setFmIndex((i) => i + 1);
                setFmChoice(null);
              }}
              className="px-4 py-2 rounded-xl bg-[#E88D48] hover:bg-[#D17835] disabled:opacity-40 text-white text-sm font-bold cursor-pointer"
            >
              Pernyataan Berikutnya
            </button>
          </div>
        </div>
      </section>

      {/* 5. Kuis Penguatan Konsep */}
      <section id="kuis-konsep" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Kuis Penguatan Konsep
          </h2>
          <p className="text-sm text-[#4A5D50] mt-1">
            Kuis singkat ini membantu memperkuat pemahaman hubungan antarkonsep (bukan evaluasi akhir).
          </p>
        </div>

        <div className="space-y-4">
          {CONCEPT_QUIZ_ITEMS.map((q, qIdx) => {
            const chosen = quizAnswers[q.id];
            const isCorrect = chosen === q.correct;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-5 space-y-3"
              >
                <p className="font-semibold text-[15px] sm:text-base text-[#1E2D24]">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                        className={`text-left rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#3D7A55] text-white border-[#3D7A55] font-semibold'
                            : 'bg-white text-[#1E2D24] border-[#DCE6DC] hover:bg-[#E9F3EC]'
                        }`}
                      >
                        <span className="font-bold mr-1.5">{opt.key}.</span>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    className={`rounded-xl p-3 text-xs sm:text-sm font-medium ${
                      isCorrect
                        ? 'bg-[#E9F3EC] text-[#1E462C] border border-[#A7CEB4]'
                        : 'bg-[#FCE4EC] text-[#7D2443] border border-[#F2BDCE]'
                    }`}
                  >
                    <strong>
                      {isCorrect ? 'Tepat!' : `Belum tepat (Jawaban benar: ${q.correct}).`}
                    </strong>{' '}
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Kesimpulan Pembelajaran */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
          Kesimpulan Pembelajaran
        </h2>
        <p className="text-sm text-[#4A5D50]">
          Buatlah kesimpulanmu sendiri dengan menghubungkan zat gizi, Isi Piringku, sistem pencernaan,
          dan kebiasaan hidup sehat.
        </p>

        <div className="space-y-2">
          <label htmlFor="m5-conclusion" className="block font-semibold text-[15px] text-[#1E2D24]">
            “Berdasarkan hasil penyelidikanku, makanan bergizi seimbang penting bagi kesehatan tubuh
            karena ....”
          </label>
          <textarea
            id="m5-conclusion"
            rows={3}
            value={state.misi5.conclusion}
            onChange={(e) =>
              updateState((prev) => ({
                ...prev,
                misi5: { ...prev.misi5, conclusion: e.target.value },
              }))
            }
            placeholder="Tuliskan kesimpulan belajarmu di sini..."
            className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSaveConclusion}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-sm sm:text-base cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan Kesimpulan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                handleSaveConclusion();
                navigateTo('misi-6');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white font-bold text-sm sm:text-base cursor-pointer"
            >
              <span>Lanjutkan ke Misi 6</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {(state.misi5.saved || savedNotice) && (
            <span className="text-xs font-semibold text-[#3D7A55]">
              Kesimpulan tersimpan di perangkat ini (penyimpanan lokal).
            </span>
          )}
        </div>
      </section>

      <PageNavFooter
        prevRoute="misi-4"
        prevLabel="Sebelumnya"
        nextRoute="misi-6"
        nextLabel="Lanjutkan ke Misi 6"
        onBeforeNext={() => markMissionComplete('i')}
      />
    </div>
  );
};

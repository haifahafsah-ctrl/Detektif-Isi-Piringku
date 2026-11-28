import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Search, Sparkles } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';

const PLATE_A_ITEMS = [
  { id: 'nasi', label: 'Nasi', note: 'Sumber karbohidrat untuk tenaga belajar.', emoji: '🍚' },
  { id: 'ikan', label: 'Ikan', note: 'Sumber protein untuk pertumbuhan dan otot.', emoji: '🐟' },
  { id: 'sayuran', label: 'Sayuran', note: 'Kaya vitamin, mineral, dan serat.', emoji: '🥬' },
  { id: 'buah', label: 'Buah', note: 'Membantu menjaga daya tahan tubuh.', emoji: '🍊' },
  { id: 'air', label: 'Air Putih', note: 'Memenuhi cairan tubuh dan membantu pencernaan.', emoji: '💧' },
];

const PLATE_B_ITEMS = [
  { id: 'mi', label: 'Mi Instan', note: 'Tinggi karbohidrat & garam, tetapi minim vitamin dan serat.', emoji: '🍜' },
  { id: 'gorengan', label: 'Gorengan', note: 'Mengandung minyak dan lemak berlebih jika terlalu sering.', emoji: '🥟' },
  { id: 'minuman', label: 'Minuman Manis', note: 'Tinggi gula tambahan, kurang baik jika dikonsumsi terus-menerus.', emoji: '🥤' },
];

export const Misi1DekatkanPage: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();
  const [selectedClue, setSelectedClue] = useState<{ plate: 'A' | 'B'; label: string; note: string } | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const { q1, q2, q3, saved } = state.misi1;

  const updateAnswer = (field: 'q1' | 'q2' | 'q3', value: string) => {
    updateState((prev) => ({
      ...prev,
      misi1: {
        ...prev.misi1,
        [field]: value,
      },
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateState((prev) => ({
      ...prev,
      misi1: { ...prev.misi1, saved: true },
    }));
    markMissionComplete('d');
    setJustSaved(true);
  };

  const hasAnyAnswer = q1.trim().length > 0 && q2.trim().length > 0 && q3.trim().length > 0;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 1 · Tahap D (Dekatkan)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Ayo Mulai
        </h1>
      </div>

      <NaraGuide
        pose="curious"
        message="Halo, Detektif Cilik! Pernahkah kamu merasa lemas, mengantuk, atau sulit berkonsentrasi saat belajar? Ada banyak hal yang memengaruhi kondisi tubuh kita, salah satunya adalah kebiasaan makan. Yuk, kita selidiki bersama!"
      />

      {/* Cerita Bergambar: Misteri Dua Piring Makanan */}
      <section id="dua-piring" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Cerita Bergambar: Misteri Dua Piring Makanan
            </h2>
            <p className="text-sm text-[#4A5D50] mt-1">
              Klik setiap makanan di Piring A dan Piring B untuk memeriksanya dengan kaca pembesar!
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D7A55]">
            <Search className="w-4 h-4" />
            Aktivitas Pengamatan
          </span>
        </div>

        {/* Narasi Rani & Bima */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#E9F3EC] border border-[#C5DEC9] p-4 space-y-1.5">
            <h3 className="font-display text-lg font-bold text-[#255238]">Kisah Rani</h3>
            <p className="text-sm sm:text-[15px] text-[#35483C] leading-relaxed">
              Rani terbiasa mengonsumsi makanan yang beragam setiap hari, seperti nasi, ikan,
              sayuran, buah, dan air putih. Saat di kelas, Rani merasa bugar dan fokus belajar.
            </p>
          </div>
          <div className="rounded-2xl bg-[#FDE4CF] border border-[#F2C39A] p-4 space-y-1.5">
            <h3 className="font-display text-lg font-bold text-[#874312]">Kisah Bima</h3>
            <p className="text-sm sm:text-[15px] text-[#4A311B] leading-relaxed">
              Bima lebih sering mengonsumsi mi instan, gorengan, dan minuman manis tanpa diimbangi
              dengan makanan beragam lainnya. Belakangan ini Bima sering merasa lemas dan mengantuk.
            </p>
          </div>
        </div>

        {/* Dua Piring Berdampingan */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Piring A */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#C5DEC9] p-5 flex flex-col items-center space-y-4">
            <div className="text-center">
              <h3 className="font-display text-xl font-bold text-[#255238]">Piring A (Menu Rani)</h3>
              <p className="text-xs text-[#4A5D50]">Nasi · Ikan · Sayuran · Buah · Air Putih</p>
            </div>

            <div className="relative w-64 h-64 rounded-full bg-white border-8 border-[#C5DEC9] shadow-sm flex items-center justify-center animate-float-gentle">
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#DCE6DC]" />
              <div className="grid grid-cols-2 gap-2 p-5 relative z-10">
                {PLATE_A_ITEMS.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedClue({ plate: 'A', label: item.label, note: item.note })}
                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-[#F1F6F1] hover:bg-[#DCECE1] transition-colors cursor-pointer"
                  >
                    <span className="text-2xl" aria-hidden="true">{item.emoji}</span>
                    <span className="text-xs font-bold text-[#1E2D24] mt-0.5">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedClue({
                  plate: 'A',
                  label: PLATE_A_ITEMS[4].label,
                  note: PLATE_A_ITEMS[4].note,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#C5DEC9] hover:bg-[#E9F3EC] text-sm font-semibold text-[#255238] cursor-pointer"
            >
              <span aria-hidden="true">💧</span>
              <span>Air Putih</span>
            </button>
          </div>

          {/* Piring B */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#F2C39A] p-5 flex flex-col items-center space-y-4">
            <div className="text-center">
              <h3 className="font-display text-xl font-bold text-[#874312]">Piring B (Menu Bima)</h3>
              <p className="text-xs text-[#6B4E35]">Mi Instan · Gorengan · Minuman Manis</p>
            </div>

            <div className="relative w-64 h-64 rounded-full bg-white border-8 border-[#F2C39A] shadow-sm flex items-center justify-center">
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#F2C39A]" />
              <div className="flex flex-wrap items-center justify-center gap-3 p-6 relative z-10">
                {PLATE_B_ITEMS.slice(0, 2).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedClue({ plate: 'B', label: item.label, note: item.note })}
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-[#FDF0C4]/60 hover:bg-[#FDE4CF] transition-colors cursor-pointer"
                  >
                    <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
                    <span className="text-xs font-bold text-[#4A311B] mt-1">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setSelectedClue({
                  plate: 'B',
                  label: PLATE_B_ITEMS[2].label,
                  note: PLATE_B_ITEMS[2].note,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#F2C39A] hover:bg-[#FDE4CF] text-sm font-semibold text-[#874312] cursor-pointer"
            >
              <span aria-hidden="true">🥤</span>
              <span>Minuman Manis</span>
            </button>
          </div>
        </div>

        {/* Clue Inspection Result */}
        {selectedClue && (
          <div className="rounded-2xl bg-[#FDF0C4] border border-[#EED88E] p-4 flex items-start gap-3">
            <Search className="w-5 h-5 text-[#6A5209] shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-bold text-[#4C3A06] text-base">
                Petunjuk Piring {selectedClue.plate}: {selectedClue.label}
              </p>
              <p className="text-sm text-[#4C3A06] mt-0.5">{selectedClue.note}</p>
            </div>
          </div>
        )}
      </section>

      {/* Pertanyaan Pemantik */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Pertanyaan Pemantik Detektif
          </h2>
          <p className="text-sm text-[#4A5D50] mt-1">
            Tuliskan pendapat awalmu sesuai pengamatan pada kedua piring di atas. Tidak ada jawaban
            yang langsung dinilai salah pada tahap ini!
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="m1-q1" className="block font-semibold text-[15px] text-[#1E2D24]">
              1. Apa perbedaan yang kamu temukan dari kedua piring makanan tersebut?
            </label>
            <textarea
              id="m1-q1"
              rows={3}
              value={q1}
              onChange={(e) => updateAnswer('q1', e.target.value)}
              placeholder="Contoh: Piring A memiliki nasi, lauk, sayur, buah, dan air putih, sedangkan Piring B hanya..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="m1-q2" className="block font-semibold text-[15px] text-[#1E2D24]">
              2. Mengapa makanan yang kita konsumsi dapat memengaruhi kondisi dan kesehatan tubuh?
            </label>
            <textarea
              id="m1-q2"
              rows={3}
              value={q2}
              onChange={(e) => updateAnswer('q2', e.target.value)}
              placeholder="Tuliskan dugaan atau pengetahuan awalmu di sini..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="m1-q3" className="block font-semibold text-[15px] text-[#1E2D24]">
              3. Bagaimana tubuh mengolah makanan agar zat gizinya dapat digunakan untuk melakukan
              aktivitas sehari-hari?
            </label>
            <textarea
              id="m1-q3"
              rows={3}
              value={q3}
              onChange={(e) => updateAnswer('q3', e.target.value)}
              placeholder="Tuliskan pemikiranmu mengenai proses pengolahan makanan di dalam tubuh..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={!hasAnyAnswer}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-colors cursor-pointer ${
                hasAnyAnswer
                  ? 'bg-[#3D7A55] hover:bg-[#316344] text-white'
                  : 'bg-[#E5EDE5] text-[#6E8073] cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan Jawaban Awal</span>
            </button>

            <span className="text-xs text-[#4A5D50]">
              {saved
                ? 'Jawaban tersimpan di perangkat ini (penyimpanan lokal).'
                : 'Isi ketiga pertanyaan untuk menyimpan petunjuk pertamamu.'}
            </span>
          </div>
        </form>

        {(saved || justSaved) && (
          <div className="pt-2 space-y-4">
            <NaraGuide
              pose="celebrating"
              compact
              message="Hebat! Kamu sudah menemukan petunjuk pertama. Mari kita lanjutkan penyelidikan!"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => navigateTo('misi-2')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white font-bold text-base transition-colors cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>Lanjutkan ke Misi 2</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </section>

      <PageNavFooter
        prevRoute="cp-tp"
        prevLabel="Sebelumnya"
        nextRoute="misi-2"
        nextLabel="Lanjutkan ke Misi 2"
        onBeforeNext={() => {
          if (hasAnyAnswer) markMissionComplete('d');
        }}
      />
    </div>
  );
};

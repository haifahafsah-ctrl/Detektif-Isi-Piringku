import React from 'react';
import { ArrowRight, Apple, Activity, HeartPulse, ShieldCheck, Utensils } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';

const WHY_NUTRITION = [
  'Memperoleh energi untuk belajar, bergerak, dan bermain.',
  'Mendukung pertumbuhan dan perkembangan tubuh secara optimal.',
  'Membantu memperbaiki jaringan tubuh yang rusak.',
  'Menjaga fungsi organ tubuh agar bekerja dengan baik.',
  'Membantu menjaga daya tahan tubuh agar tidak mudah sakit.',
  'Mendukung kelancaran berbagai aktivitas sehari-hari.',
];

const TOPIC_CARDS = [
  {
    title: 'Jenis Zat Gizi dan Manfaatnya',
    desc: 'Mengenal karbohidrat, protein, lemak, vitamin, mineral, dan air serta sumber makanannya.',
    bg: 'bg-[#FDF0C4]',
    text: 'text-[#6A5209]',
    emoji: '🥑',
  },
  {
    title: 'Prinsip Isi Piringku',
    desc: 'Memahami pembagian porsi makanan pokok, lauk-pauk, sayuran, dan buah-buahan dalam satu piring.',
    bg: 'bg-[#E9F3EC]',
    text: 'text-[#2D6242]',
    emoji: '🍽️',
  },
  {
    title: 'Sistem Pencernaan Manusia',
    desc: 'Menelusuri perjalanan makanan dari mulut hingga anus agar zat gizi dapat diserap tubuh.',
    bg: 'bg-[#FDE4CF]',
    text: 'text-[#874312]',
    emoji: '🫀',
  },
  {
    title: 'Kebiasaan Hidup Sehat',
    desc: 'Menerapkan pola makan beragam, cuci tangan, minum air putih, olahraga, dan istirahat cukup.',
    bg: 'bg-[#EDE7F6]',
    text: 'text-[#4B3482]',
    emoji: '🏃',
  },
];

export const PengenalanPage: React.FC = () => {
  const { navigateTo } = useLearning();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Pengenalan Pembelajaran · IPAS Fase C
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Kenali Misi Detektif Gizi!
        </h1>
      </div>

      <NaraGuide
        pose="explaining"
        message="Sebelum memulai petualangan, yuk, kenali terlebih dahulu apa yang akan kita selidiki!"
      />

      {/* Pengertian Gizi Seimbang & Hubungan dengan Kesehatan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-[#DCE6DC] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#E9F3EC] text-[#2D6242] flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
              Pengertian Gizi Seimbang
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#35483C] leading-relaxed">
            <strong>Gizi seimbang</strong> merupakan susunan makanan sehari-hari yang mengandung zat
            gizi dalam jenis dan jumlah yang sesuai dengan kebutuhan tubuh, dengan memperhatikan
            keberagaman makanan, kebiasaan hidup bersih, aktivitas fisik, dan pemantauan berat
            badan secara berkala.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl bg-[#FAF8F3] border border-[#E5EDE5] p-3 text-sm font-medium text-[#35483C]">
              🥗 Makanan beragam
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-[#E5EDE5] p-3 text-sm font-medium text-[#35483C]">
              🧼 Kebiasaan hidup bersih
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-[#E5EDE5] p-3 text-sm font-medium text-[#35483C]">
              ⚽ Aktivitas fisik rutin
            </div>
            <div className="rounded-xl bg-[#FAF8F3] border border-[#E5EDE5] p-3 text-sm font-medium text-[#35483C]">
              ⚖️ Pantau berat badan
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-[#DCE6DC] p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FDE4CF] text-[#874312] flex items-center justify-center">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
              Hubungan Makanan dengan Kesehatan Tubuh
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#35483C] leading-relaxed">
            Makanan yang kita konsumsi akan melalui <strong>proses pencernaan</strong> di dalam tubuh.
            Zat gizi dari makanan tersebut diolah menjadi bentuk yang lebih sederhana, kemudian
            diserap dan dimanfaatkan oleh tubuh untuk menjalankan berbagai fungsi penting.
          </p>
          <p className="text-[15px] sm:text-base text-[#35483C] leading-relaxed">
            Kebiasaan mengonsumsi makanan yang beragam dan bergizi seimbang berperan penting dalam
            menjaga kesehatan tubuh serta sistem organ kita sehari-hari.
          </p>
        </section>
      </div>

      {/* Mengapa Tubuh Membutuhkan Makanan Bergizi */}
      <section className="bg-[#F1F6F1] rounded-2xl border border-[#C5DEC9] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white text-[#3D7A55] flex items-center justify-center border border-[#C5DEC9]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
            Mengapa Tubuh Membutuhkan Makanan Bergizi?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_NUTRITION.map((reason, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-[#DCE6DC] p-4 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-lg bg-[#FDF0C4] text-[#6A5209] font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <p className="text-sm sm:text-[15px] text-[#35483C] font-medium leading-relaxed">
                {reason}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Apa yang Akan Kita Pelajari */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <Apple className="w-6 h-6 text-[#3D7A55]" />
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Apa yang Akan Kita Pelajari?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOPIC_CARDS.map((card, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#DCE6DC] p-5 space-y-3">
              <div className={`w-12 h-12 rounded-2xl ${card.bg} flex items-center justify-center text-2xl`}>
                <span aria-hidden="true">{card.emoji}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#1E2D24]">{card.title}</h3>
              <p className="text-sm text-[#4A5D50] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => navigateTo('cp-tp')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-base transition-colors cursor-pointer"
          >
            <Activity className="w-5 h-5" />
            <span>Lihat Tujuan Pembelajaran</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <PageNavFooter
        prevRoute="beranda"
        prevLabel="Sebelumnya"
        nextRoute="cp-tp"
        nextLabel="Lihat Tujuan Pembelajaran"
      />
    </div>
  );
};

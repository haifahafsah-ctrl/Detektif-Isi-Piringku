import React from 'react';
import { ArrowRight, BookOpen, Compass, HeartPulse, Microscope, ClipboardList } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { Pos1ZatGizi } from '../components/misi3/Pos1ZatGizi';
import { Pos2IsiPiringku } from '../components/misi3/Pos2IsiPiringku';
import { Pos3Pencernaan } from '../components/misi3/Pos3Pencernaan';
import { Pos4KebiasaanSehat } from '../components/misi3/Pos4KebiasaanSehat';
import { LkpdInteraktif } from '../components/misi3/LkpdInteraktif';

const POS_CARDS = [
  {
    id: 'pos-1-zat-gizi',
    label: 'Pos 1',
    title: 'Selidiki Kandungan Zat Gizi',
    desc: '6 jenis zat gizi & game memasangkan makanan.',
    bg: 'bg-[#FDF0C4]',
    text: 'text-[#6A5209]',
    icon: Microscope,
  },
  {
    id: 'pos-2-isi-piringku',
    label: 'Pos 2',
    title: 'Jelajahi Isi Piringku',
    desc: 'Porsi 1/3 & 1/6 serta simulasi Susun Isi Piringmu.',
    bg: 'bg-[#E9F3EC]',
    text: 'text-[#255238]',
    icon: Compass,
  },
  {
    id: 'pos-3-pencernaan',
    label: 'Pos 3',
    title: 'Petualangan Makanan di Tubuh',
    desc: 'Organ pencernaan, animasi perjalanan & urutan.',
    bg: 'bg-[#FDE4CF]',
    text: 'text-[#874312]',
    icon: HeartPulse,
  },
  {
    id: 'pos-4-kebiasaan',
    label: 'Pos 4',
    title: 'Selidiki Kebiasaan Hidup Sehat',
    desc: 'Pola hidup sehat & game Pilah Kebiasaan.',
    bg: 'bg-[#EDE7F6]',
    text: 'text-[#4B3482]',
    icon: BookOpen,
  },
  {
    id: 'lkpd-interaktif',
    label: 'LKPD',
    title: 'Catatan Penyelidikan',
    desc: 'LKPD kelompok terbimbing (simpan, cetak, unduh).',
    bg: 'bg-[#FCE4EC]',
    text: 'text-[#8C2B4D]',
    icon: ClipboardList,
  },
];

export const Misi3EksplorasiPage: React.FC = () => {
  const { markMissionComplete, navigateTo } = useLearning();

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2 no-print">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 3 · Tahap E (Eksplorasi)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Ayo Menjelajah
        </h1>
      </div>

      <div className="no-print">
        <NaraGuide
          pose="magnifying"
          message="Detektif Cilik, sekarang waktunya melakukan penyelidikan! Ada empat pos yang harus kamu jelajahi untuk menemukan rahasia makanan bergizi dan tubuh yang sehat."
        />
      </div>

      {/* 4 Pos Eksplorasi + LKPD Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 no-print">
        {POS_CARDS.map((card) => {
          const IconComp = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => jumpTo(card.id)}
              className="text-left bg-white rounded-2xl border border-[#DCE6DC] p-4 hover:shadow-sm transition-all flex flex-col justify-between gap-2 cursor-pointer"
            >
              <div className="space-y-2">
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${card.bg} ${card.text} text-xs font-bold`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{card.label}</span>
                </div>
                <h2 className="font-display font-bold text-base text-[#1E2D24] leading-snug">
                  {card.title}
                </h2>
                <p className="text-xs text-[#4A5D50] leading-relaxed">{card.desc}</p>
              </div>
              <span className="text-xs font-bold text-[#3D7A55] inline-flex items-center gap-1 pt-1">
                Buka <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          );
        })}
      </section>

      {/* Pos 1 */}
      <div className="no-print">
        <Pos1ZatGizi />
      </div>

      {/* Pos 2 */}
      <div className="no-print">
        <Pos2IsiPiringku />
      </div>

      {/* Pos 3 */}
      <div className="no-print">
        <Pos3Pencernaan />
      </div>

      {/* Pos 4 */}
      <div className="no-print">
        <Pos4KebiasaanSehat />
      </div>

      {/* LKPD Interaktif */}
      <LkpdInteraktif />

      <div className="flex justify-end no-print">
        <button
          type="button"
          onClick={() => {
            markMissionComplete('e');
            navigateTo('misi-4');
          }}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-base transition-colors cursor-pointer"
        >
          <span>Lanjutkan ke Misi 4</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <PageNavFooter
        prevRoute="misi-2"
        prevLabel="Sebelumnya"
        nextRoute="misi-4"
        nextLabel="Lanjutkan ke Misi 4"
        onBeforeNext={() => markMissionComplete('e')}
      />
    </div>
  );
};

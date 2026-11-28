import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';

const MATERI_ITEMS = [
  {
    title: 'Jenis Zat Gizi dan Manfaatnya',
    desc: 'Pelajari enam zat gizi utama (karbohidrat, protein, lemak, vitamin, mineral, dan air) lengkap dengan fungsi serta contoh makanannya.',
    targetSection: 'pos-1-zat-gizi',
    emoji: '🥑',
    bg: 'bg-[#FDF0C4]',
    border: 'border-[#EED88E]',
  },
  {
    title: 'Prinsip Isi Piringku',
    desc: 'Pahami pembagian porsi makanan pokok (1/3), lauk-pauk (1/6), sayuran (1/3), buah-buahan (1/6), dan anjuran pola hidup bersih.',
    targetSection: 'pos-2-isi-piringku',
    emoji: '🍽️',
    bg: 'bg-[#E9F3EC]',
    border: 'border-[#C5DEC9]',
  },
  {
    title: 'Sistem Pencernaan Manusia',
    desc: 'Telusuri organ pencernaan mulai dari mulut, kerongkongan, lambung, usus halus, usus besar, rektum, hingga anus.',
    targetSection: 'pos-3-pencernaan',
    emoji: '🫀',
    bg: 'bg-[#FDE4CF]',
    border: 'border-[#F2C39A]',
  },
  {
    title: 'Kebiasaan Hidup Sehat',
    desc: 'Ketahui kebiasaan sehari-hari yang menjaga kesehatan organ tubuh, mulai dari mencuci tangan, minum air putih, hingga berolahraga.',
    targetSection: 'pos-4-kebiasaan',
    emoji: '🏃',
    bg: 'bg-[#EDE7F6]',
    border: 'border-[#CFC1E8]',
  },
];

export const MateriPage: React.FC = () => {
  const { navigateTo } = useLearning();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Akses Cepat · Materi Pembelajaran IPAS Fase C
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Materi Pembelajaran
        </h1>
      </div>

      <NaraGuide
        pose="explaining"
        message="Ingin langsung membaca atau mengulang materi tertentu? Klik tombol Pelajari Materi untuk langsung menuju pos penyelidikan yang sesuai di Misi 3 (Eksplorasi)!"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MATERI_ITEMS.map((item) => (
          <div
            key={item.targetSection}
            className={`bg-white rounded-3xl border ${item.border} p-6 flex flex-col justify-between gap-5`}
          >
            <div className="space-y-3">
              <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center text-3xl`}>
                <span aria-hidden="true">{item.emoji}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#1E2D24]">{item.title}</h2>
              <p className="text-[15px] text-[#425849] leading-relaxed">{item.desc}</p>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('misi-3', item.targetSection)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold transition-colors self-start cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Pelajari Materi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <PageNavFooter
        prevRoute="beranda"
        prevLabel="Sebelumnya"
        nextRoute="misi-3"
        nextLabel="Buka Misi 3 (Eksplorasi)"
      />
    </div>
  );
};

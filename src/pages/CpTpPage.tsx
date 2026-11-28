import React from 'react';
import { ArrowRight, CheckCircle2, Target, Compass } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import {
  AKU_BISA_LIST,
  CAPAIAN_PEMBELAJARAN,
  TUJUAN_PEMBELAJARAN,
} from '../data/curriculumData';

export const CpTpPage: React.FC = () => {
  const { navigateTo } = useLearning();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Identitas Kurikulum · IPAS Fase C (Kelas V–VI SD)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Capaian dan Tujuan Pembelajaran
        </h1>
      </div>

      <NaraGuide
        pose="curious"
        message="Ini adalah peta target misi kita! Setelah menyelesaikan seluruh petualangan DHETIK, kamu akan menguasai semua kemampuan hebat di bawah ini."
      />

      {/* Capaian Pembelajaran (CP) */}
      <section className="bg-[#E9F3EC] rounded-2xl border border-[#C5DEC9] p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white text-[#255238] flex items-center justify-center border border-[#C5DEC9]">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
            Capaian Pembelajaran (CP)
          </h2>
        </div>
        <p className="font-display text-lg sm:text-xl font-semibold text-[#1E2D24] bg-white rounded-xl border border-[#DCE6DC] p-5 leading-relaxed">
          “{CAPAIAN_PEMBELAJARAN}”
        </p>
      </section>

      {/* Tujuan Pembelajaran (TP) */}
      <section className="bg-white rounded-2xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FDF0C4] text-[#6A5209] flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
            Tujuan Pembelajaran (TP)
          </h2>
        </div>

        <div className="space-y-3">
          {TUJUAN_PEMBELAJARAN.map((tp, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF8F3] border border-[#E5EDE5]"
            >
              <span className="w-8 h-8 rounded-xl bg-[#3D7A55] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                {index + 1}
              </span>
              <p className="text-[15px] sm:text-base text-[#1E2D24] leading-relaxed">
                {tp}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Setelah Menyelesaikan Misi, Aku Bisa... */}
      <section className="bg-[#FDF0C4]/50 rounded-2xl border border-[#EED88E] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E2D24]">
          Setelah Menyelesaikan Misi, Aku Bisa...
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {AKU_BISA_LIST.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-[#EED88E] p-4 flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-[#3D7A55] shrink-0" />
              <span className="text-[15px] font-medium text-[#1E2D24]">{item}</span>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => navigateTo('misi-1')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-base transition-colors cursor-pointer"
          >
            <span>Mulai Misi Pertama</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <PageNavFooter
        prevRoute="pengenalan"
        prevLabel="Sebelumnya"
        nextRoute="misi-1"
        nextLabel="Mulai Misi Pertama"
      />
    </div>
  );
};

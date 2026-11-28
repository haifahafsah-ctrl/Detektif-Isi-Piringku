import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Sparkles,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { ProyekMenuSehat } from '../components/misi6/ProyekMenuSehat';
import { GaleriDanRubrik } from '../components/misi6/GaleriDanRubrik';
import { HABIT_REFLECTION_STATEMENTS } from '../data/curriculumData';

const MOOD_OPTIONS = [
  { id: 'senang' as const, label: 'Senang', emoji: '😊' },
  { id: 'bersemangat' as const, label: 'Bersemangat', emoji: '🤩' },
  { id: 'biasa' as const, label: 'Biasa saja', emoji: '🙂' },
  { id: 'bingung' as const, label: 'Masih bingung', emoji: '🤔' },
];

export const Misi6KaryakuPage: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();
  const [savedNotice, setSavedNotice] = useState(false);

  const m6 = state.misi6;
  const completedM6 = state.completedMissions.k;

  const setHabitAnswer = (idx: number, val: 'Selalu' | 'Kadang-kadang' | 'Tidak Pernah') => {
    updateState((prev) => ({
      ...prev,
      misi6: {
        ...prev.misi6,
        habitReflection: {
          ...prev.misi6.habitReflection,
          [idx]: val,
        },
      },
    }));
  };

  const handleSaveReflection = () => {
    updateState((prev) => ({
      ...prev,
      misi6: { ...prev.misi6, reflectionSaved: true },
    }));
    setSavedNotice(true);
  };

  const handleCompleteMission = () => {
    handleSaveReflection();
    markMissionComplete('k');
  };

  const handleDownloadPromise = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 960;
    canvas.height = 540;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FAF8F3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#3D7A55';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 912, 492);

    ctx.fillStyle = '#E9F3EC';
    ctx.fillRect(40, 40, 880, 96);

    ctx.fillStyle = '#255238';
    ctx.font = 'bold 34px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KARTU JANJI DETEKTIF GIZI', 480, 96);

    ctx.fillStyle = '#1E2D24';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Nama: ${m6.studentOrGroup || 'Detektif Cilik'}`, 480, 190);

    ctx.font = '22px sans-serif';
    ctx.fillStyle = '#35483C';
    ctx.fillText('“Mulai hari ini, aku berjanji untuk menjaga kesehatan tubuh dengan cara:', 480, 245);

    const text = m6.promiseText.trim() || 'mengonsumsi makanan bergizi seimbang sesuai Isi Piringku dan minum air putih yang cukup.';
    const words = `${text}”`.split(' ');
    let line = '';
    let y = 300;
    ctx.font = 'bold 25px sans-serif';
    ctx.fillStyle = '#255238';
    words.forEach((w) => {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 780) {
        ctx.fillText(line, 480, y);
        y += 38;
        line = w;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 480, y);

    ctx.font = '18px sans-serif';
    ctx.fillStyle = '#6A5209';
    ctx.fillText('Detektif Isi Piringku · Misi Menjadi Generasi Sehat!', 480, 470);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Janji_Detektif_Gizi.png';
    a.click();
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2 no-print">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 6 · Tahap K (Karya dan Refleksi)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Karyaku
        </h1>
      </div>

      <div className="no-print">
        <NaraGuide
          pose="celebrating"
          message="Selamat, Detektif Cilik! Kamu telah menemukan berbagai rahasia tentang makanan bergizi dan kesehatan tubuh. Sekarang, saatnya menggunakan pengetahuanmu untuk membuat karya dan merencanakan kebiasaan hidup sehat!"
        />
      </div>

      {/* 1. Proyek Menu Sehat Detektif Gizi */}
      <ProyekMenuSehat />

      {/* 2. Galeri Karya & Rubrik Penilaian */}
      <GaleriDanRubrik />

      {/* 3. Refleksi Kebiasaan Makan */}
      <section id="refleksi-pembelajaran" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6 no-print">
        <div>
          <p className="text-xs font-semibold text-[#3D7A55]">Refleksi Kebiasaan Makan</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24] mt-0.5">
            Misi Detektif Gizi: Sudah Sehatkah Kebiasaan Makanku?
          </h2>
        </div>

        <NaraGuide
          pose="curious"
          compact
          message="Halo, Detektif Gizi! Setelah mempelajari materi tentang gizi seimbang, sekarang waktunya kamu memeriksa kebiasaan makan dan pola hidupmu sehari-hari. Jawablah dengan jujur, ya!"
        />

        {/* 8 Pernyataan Refleksi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HABIT_REFLECTION_STATEMENTS.map((stmt, idx) => {
            const current = m6.habitReflection[idx];
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-4 space-y-3"
              >
                <p className="font-semibold text-[15px] text-[#1E2D24]">
                  {idx + 1}. {stmt}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(['Selalu', 'Kadang-kadang', 'Tidak Pernah'] as const).map((opt) => {
                    const active = current === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setHabitAnswer(idx, opt)}
                        className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                            : 'bg-white text-[#35483C] border-[#DCE6DC] hover:bg-[#E9F3EC]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Pikirkan dan Jawab! */}
        <div className="pt-4 space-y-4">
          <h3 className="font-display text-xl font-bold text-[#1E2D24]">
            Pikirkan dan Jawab!
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                key: 'q1' as const,
                q: '1. Apa pengetahuan baru yang kamu dapatkan setelah mempelajari materi gizi seimbang?',
              },
              {
                key: 'q2' as const,
                q: '2. Makanan bergizi apa yang paling sering kamu konsumsi di rumah?',
              },
              {
                key: 'q3' as const,
                q: '3. Apakah kebiasaan makanmu selama ini sudah sesuai dengan prinsip gizi seimbang? Jelaskan!',
              },
              {
                key: 'q4' as const,
                q: '4. Kebiasaan apa yang masih perlu kamu perbaiki agar tubuhmu tetap sehat?',
              },
            ].map((item) => (
              <div key={item.key} className="space-y-1.5">
                <label htmlFor={`think-${item.key}`} className="block font-semibold text-sm text-[#1E2D24]">
                  {item.q}
                </label>
                <textarea
                  id={`think-${item.key}`}
                  rows={3}
                  value={m6.thinkAnswers[item.key]}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      misi6: {
                        ...prev.misi6,
                        thinkAnswers: {
                          ...prev.misi6.thinkAnswers,
                          [item.key]: e.target.value,
                        },
                      },
                    }))
                  }
                  className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Refleksi Pengalaman Belajar (Format DHETIK) */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6 no-print">
        <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
          Refleksi Pengalaman Belajar
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Aku tahu */}
          <div className="rounded-2xl bg-[#E9F3EC] border border-[#C5DEC9] p-5 space-y-3">
            <h3 className="font-display text-xl font-bold text-[#255238]">Aku tahu ....</h3>
            <p className="text-xs text-[#35483C]">
              Tuliskan pengetahuan baru yang kamu peroleh setelah menyelesaikan misi pembelajaran.
            </p>
            <textarea
              rows={4}
              value={m6.dhetikReflection.know}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  misi6: {
                    ...prev.misi6,
                    dhetikReflection: { ...prev.misi6.dhetikReflection, know: e.target.value },
                  },
                }))
              }
              placeholder="Aku tahu bahwa..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          {/* Aku merasa */}
          <div className="rounded-2xl bg-[#FDF0C4]/70 border border-[#EED88E] p-5 space-y-3">
            <h3 className="font-display text-xl font-bold text-[#6A5209]">Aku merasa ....</h3>
            <p className="text-xs text-[#4C3A06]">
              Pilih ekspresi perasaanmu dan ceritakan pengalamanmu selama belajar.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {MOOD_OPTIONS.map((mood) => {
                const selected = m6.dhetikReflection.feelMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    onClick={() =>
                      updateState((prev) => ({
                        ...prev,
                        misi6: {
                          ...prev.misi6,
                          dhetikReflection: { ...prev.misi6.dhetikReflection, feelMood: mood.id },
                        },
                      }))
                    }
                    className={`rounded-xl border px-2.5 py-2 text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                      selected
                        ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                        : 'bg-white text-[#1E2D24] border-[#EED88E]'
                    }`}
                  >
                    <span className="text-base" aria-hidden="true">{mood.emoji}</span>
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>
            <textarea
              rows={2}
              value={m6.dhetikReflection.feelText}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  misi6: {
                    ...prev.misi6,
                    dhetikReflection: { ...prev.misi6.dhetikReflection, feelText: e.target.value },
                  },
                }))
              }
              placeholder="Ceritakan perasaanmu selama petualangan..."
              className="w-full rounded-xl border border-[#EED88E] bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          {/* Aku ingin mencoba */}
          <div className="rounded-2xl bg-[#FDE4CF]/70 border border-[#F2C39A] p-5 space-y-3">
            <h3 className="font-display text-xl font-bold text-[#874312]">Aku ingin mencoba ....</h3>
            <p className="text-xs text-[#4A311B]">
              Tuliskan kebiasaan sehat yang ingin kamu terapkan dalam kehidupan sehari-hari.
            </p>
            <textarea
              rows={4}
              value={m6.dhetikReflection.tryText}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  misi6: {
                    ...prev.misi6,
                    dhetikReflection: { ...prev.misi6.dhetikReflection, tryText: e.target.value },
                  },
                }))
              }
              placeholder="Aku ingin mencoba..."
              className="w-full rounded-xl border border-[#F2C39A] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
        </div>
      </section>

      {/* 5. Janji Detektif Gizi & Penyelesaian Misi */}
      <section className="bg-white rounded-3xl border border-[#C5DEC9] p-6 sm:p-8 space-y-6 no-print">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Janji Detektif Gizi
          </h2>
          <p className="text-sm font-semibold text-[#255238]">
            “Mulai hari ini, aku berjanji untuk menjaga kesehatan tubuh dengan cara ....”
          </p>
        </div>

        <textarea
          rows={3}
          value={m6.promiseText}
          onChange={(e) =>
            updateState((prev) => ({
              ...prev,
              misi6: { ...prev.misi6, promiseText: e.target.value },
            }))
          }
          placeholder="Contoh: selalu sarapan, makan sayur dan buah setiap hari, serta minum air putih yang cukup..."
          className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
        />

        {/* Kartu Digital Janji Detektif Gizi */}
        <div className="rounded-2xl border-2 border-[#3D7A55] bg-[#F1F6F1] p-6 text-center space-y-2">
          <p className="text-xs font-bold text-[#3D7A55] uppercase tracking-wider">
            Kartu Komitmen Detektif Gizi
          </p>
          <p className="font-display text-lg sm:text-xl font-bold text-[#1E2D24]">
            {m6.studentOrGroup || 'Detektif Cilik'}
          </p>
          <p className="text-sm sm:text-base text-[#255238] italic max-w-2xl mx-auto">
            “Mulai hari ini, aku berjanji untuk menjaga kesehatan tubuh dengan cara{' '}
            {m6.promiseText.trim() || '...'}”
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleSaveReflection}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#3D7A55] bg-white hover:bg-[#E9F3EC] text-[#255238] text-sm font-bold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan Refleksi</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPromise}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-[#1E2D24] text-sm font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Janji Sehatku</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCompleteMission}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-base font-bold cursor-pointer"
          >
            <Sparkles className="w-5 h-5" />
            <span>Selesaikan Misi</span>
          </button>
        </div>

        {(m6.reflectionSaved || savedNotice) && !completedM6 && (
          <p className="text-xs font-semibold text-[#3D7A55]">
            Refleksi tersimpan di perangkat ini (penyimpanan lokal).
          </p>
        )}

        {/* Pesan Apresiasi & Lencana Digital DETEKTIF GIZI HEBAT */}
        {completedM6 && (
          <div className="rounded-3xl bg-[#FDF0C4]/70 border-2 border-[#C79A21] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
            {/* Lencana Digital SVG */}
            <div className="shrink-0">
              <svg
                viewBox="0 0 180 180"
                className="w-40 h-40"
                role="img"
                aria-label="Lencana Digital Detektif Gizi Hebat"
              >
                <circle cx="90" cy="90" r="82" fill="#3D7A55" stroke="#255238" strokeWidth="4" />
                <circle cx="90" cy="90" r="70" fill="#FAF8F3" stroke="#F6D878" strokeWidth="4" strokeDasharray="6 4" />
                <text x="90" y="64" textAnchor="middle" className="text-[30px]">🏅</text>
                <text x="90" y="96" textAnchor="middle" className="fill-[#255238] font-bold text-[14px]">
                  DETEKTIF GIZI
                </text>
                <text x="90" y="116" textAnchor="middle" className="fill-[#C76C24] font-extrabold text-[18px]">
                  HEBAT
                </text>
                <text x="90" y="140" textAnchor="middle" className="fill-[#4A5D50] font-semibold text-[10px]">
                  6 MISI DHETIK SELESAI
                </text>
              </svg>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6A5209]">
                <Award className="w-4 h-4" />
                <span>Lencana Digital Terbuka</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#1E2D24]">
                “Selamat! Kamu telah menyelesaikan enam misi DHETIK. Sekarang kamu resmi menjadi
                Detektif Gizi Hebat! Jangan lupa menerapkan kebiasaan hidup sehat setiap hari, ya!”
              </h3>
              <button
                type="button"
                onClick={() => navigateTo('evaluasi')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-base cursor-pointer"
              >
                <span>Kerjakan Evaluasi Akhir</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </section>

      <PageNavFooter
        prevRoute="misi-5"
        prevLabel="Sebelumnya"
        nextRoute="evaluasi"
        nextLabel="Kerjakan Evaluasi Akhir"
        onBeforeNext={() => markMissionComplete('k')}
      />
    </div>
  );
};

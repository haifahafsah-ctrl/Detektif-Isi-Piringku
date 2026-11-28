import React from 'react';
import { ArrowRight, CheckCircle2, PlayCircle, User } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { PageRoute } from '../types';

interface ActivityLinkCard {
  title: string;
  stageLabel: string;
  desc: string;
  route: PageRoute;
  sectionId: string;
  emoji: string;
  bg: string;
}

const ACTIVITIES_LIST: ActivityLinkCard[] = [
  {
    title: 'Mengamati dua piring makanan',
    stageLabel: 'Misi 1 · Dekatkan',
    desc: 'Bandingkan Piring A milik Rani dan Piring B milik Bima dengan kaca pembesar.',
    route: 'misi-1',
    sectionId: 'dua-piring',
    emoji: '🔍',
    bg: 'bg-[#E9F3EC]',
  },
  {
    title: 'Mengenal makanan lokal',
    stageLabel: 'Misi 2 · Hubungkan',
    desc: 'Selidiki kandungan gizi dan manfaat makanan lokal seperti tempe, ikan pepes, dan karedok.',
    route: 'misi-2',
    sectionId: 'makanan-lokal',
    emoji: '🍲',
    bg: 'bg-[#FDF0C4]',
  },
  {
    title: 'Memilih bekal sekolah',
    stageLabel: 'Misi 2 · Hubungkan',
    desc: 'Susun pilihan bekal sekolah yang bergizi seimbang, bersih, dan sehat.',
    route: 'misi-2',
    sectionId: 'pilih-bekal',
    emoji: '🍱',
    bg: 'bg-[#FDF0C4]',
  },
  {
    title: 'Mencocokkan makanan dengan zat gizi',
    stageLabel: 'Misi 3 · Pos 1',
    desc: 'Mainkan game memasangkan jenis makanan dengan zat gizi utamanya.',
    route: 'misi-3',
    sectionId: 'pos-1-zat-gizi',
    emoji: '🥑',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'Simulasi Isi Piringku',
    stageLabel: 'Misi 3 · Pos 2',
    desc: 'Susun 17 bahan makanan ke bagian 1/3 dan 1/6 piring yang tepat.',
    route: 'misi-3',
    sectionId: 'pos-2-isi-piringku',
    emoji: '🍽️',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'Simulasi perjalanan makanan',
    stageLabel: 'Misi 3 · Pos 3',
    desc: 'Amati animasi perjalanan makanan melewati tujuh organ pencernaan manusia.',
    route: 'misi-3',
    sectionId: 'pos-3-pencernaan',
    emoji: '🫀',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'Mengurutkan organ pencernaan',
    stageLabel: 'Misi 3 · Pos 3',
    desc: 'Susun urutan organ sistem pencernaan dari mulut hingga anus secara tepat.',
    route: 'misi-3',
    sectionId: 'urutkan-organ',
    emoji: '🧩',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'Memilah kebiasaan hidup sehat',
    stageLabel: 'Misi 3 · Pos 4',
    desc: 'Kelompokkan kebiasaan yang perlu diterapkan dan kebiasaan yang perlu diperbaiki.',
    route: 'misi-3',
    sectionId: 'pos-4-kebiasaan',
    emoji: '🧼',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'LKPD interaktif',
    stageLabel: 'Misi 3 · Eksplorasi',
    desc: 'Lengkapi catatan penyelidikan kelompok yang dapat disimpan, dicetak, dan diunduh.',
    route: 'misi-3',
    sectionId: 'lkpd-interaktif',
    emoji: '📋',
    bg: 'bg-[#FDE4CF]',
  },
  {
    title: 'Diskusi kelompok',
    stageLabel: 'Misi 4 · Tukar Gagasan',
    desc: 'Pecahkan kasus kebiasaan makan Andi bersama kelompok dan bagikan di Padlet.',
    route: 'misi-4',
    sectionId: 'diskusi-kelompok',
    emoji: '💬',
    bg: 'bg-[#FCE4EC]',
  },
  {
    title: 'Fakta atau Mitos',
    stageLabel: 'Misi 5 · Ikat Konsep',
    desc: 'Luruskan kesalahpahaman seputar lemak, harga makanan bergizi, dan penyerapan gizi.',
    route: 'misi-5',
    sectionId: 'fakta-mitos',
    emoji: '⚖️',
    bg: 'bg-[#EDE7F6]',
  },
  {
    title: 'Kuis penguatan konsep',
    stageLabel: 'Misi 5 · Ikat Konsep',
    desc: 'Uji pemahaman hubungan antarkonsep gizi seimbang dan sistem pencernaan.',
    route: 'misi-5',
    sectionId: 'kuis-konsep',
    emoji: '💡',
    bg: 'bg-[#EDE7F6]',
  },
  {
    title: 'Proyek menu sehat',
    stageLabel: 'Misi 6 · Karya & Refleksi',
    desc: 'Rancang menu makanan sehat 1 hari dan ubah menjadi poster digital.',
    route: 'misi-6',
    sectionId: 'proyek-menu',
    emoji: '🎨',
    bg: 'bg-[#E5F2EE]',
  },
  {
    title: 'Refleksi pembelajaran',
    stageLabel: 'Misi 6 · Karya & Refleksi',
    desc: 'Periksa kebiasaan makanmu, isi refleksi DHETIK, dan buat Janji Detektif Gizi.',
    route: 'misi-6',
    sectionId: 'refleksi-pembelajaran',
    emoji: '🌟',
    bg: 'bg-[#E5F2EE]',
  },
];

export const AktivitasPage: React.FC = () => {
  const { navigateTo, state, completedCount } = useLearning();
  const profile = state.studentProfile;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Akses Cepat · 14 Aktivitas Interaktif DHETIK
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Aktivitas Pembelajaran
        </h1>
      </div>

      {/* Profil & Progres Siswa */}
      {profile?.fullName?.trim() && (
        <section className="bg-white rounded-2xl border border-[#C5DEC9] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#E9F3EC] text-[#255238] flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#4A5D50]">Profil Siswa Aktif</p>
              <h2 className="font-display text-lg font-extrabold text-[#1E2D24]">
                {profile.fullName}
              </h2>
              <p className="text-xs sm:text-sm text-[#35483C]">
                Kelas {profile.className} · Nomor Absen{' '}
                <span className="tabular-nums font-semibold">{profile.absenNumber}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-[#255238]">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <CheckCircle2 className="w-4 h-4 text-[#3D7A55]" />
              {completedCount}/6 Misi DHETIK Selesai
            </span>
            <span className="tabular-nums text-[#4A5D50]">
              Evaluasi: {state.evaluasi.submitted ? `Nilai ${state.evaluasi.score}` : 'Belum dikerjakan'}
            </span>
          </div>
        </section>
      )}

      <NaraGuide
        pose="magnifying"
        message={
          profile?.fullName?.trim()
            ? `Hai ${profile.fullName}! Pilih aktivitas, permainan, simulasi, atau proyek yang ingin kamu jalankan di bawah ini.`
            : 'Pilih aktivitas, permainan, simulasi, atau proyek yang ingin kamu jalankan! Setiap tombol akan mengarahkanmu langsung ke kegiatan terkait di dalam misi DHETIK.'
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACTIVITIES_LIST.map((act, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-[#DCE6DC] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className={`w-11 h-11 rounded-xl ${act.bg} flex items-center justify-center text-2xl`}>
                  <span aria-hidden="true">{act.emoji}</span>
                </div>
                <span className="text-xs font-semibold text-[#4A5D50]">{act.stageLabel}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#1E2D24]">{act.title}</h2>
              <p className="text-sm text-[#4A5D50] leading-relaxed">{act.desc}</p>
            </div>

            <button
              type="button"
              onClick={() => navigateTo(act.route, act.sectionId)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold transition-colors self-start cursor-pointer"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Mulai Aktivitas</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <PageNavFooter
        prevRoute="materi"
        prevLabel="Sebelumnya"
        nextRoute="misi-1"
        nextLabel="Mulai dari Misi 1"
      />
    </div>
  );
};

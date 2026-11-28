import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FileCheck,
  Lightbulb,
  MessageSquare,
  Search,
  Sparkles,
  CheckCircle2,
  ClipboardCheck,
  Award,
  User,
  Pencil,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { TutorialVideoPlayer } from '../components/TutorialVideoPlayer';
import { MISSIONS_META } from '../data/curriculumData';
import heroIllustration from '../assets/images/hero_detektif_piringku_v2_1795604053628.jpg';

const GUIDE_STEPS = [
  {
    num: 1,
    text: 'Bacalah pengenalan dan tujuan pembelajaran.',
    bg: 'bg-[#E9F3EC]',
    icon: BookOpen,
  },
  {
    num: 2,
    text: 'Mulailah petualangan melalui enam misi DHETIK secara berurutan.',
    bg: 'bg-[#FDF0C4]',
    icon: Compass,
  },
  {
    num: 3,
    text: 'Amati ilustrasi dan ikuti petunjuk dari Nara.',
    bg: 'bg-[#FDE4CF]',
    icon: Search,
  },
  {
    num: 4,
    text: 'Jelajahi materi, permainan, simulasi, dan LKPD.',
    bg: 'bg-[#FCE4EC]',
    icon: Sparkles,
  },
  {
    num: 5,
    text: 'Berdiskusilah bersama teman kelompokmu.',
    bg: 'bg-[#EDE7F6]',
    icon: MessageSquare,
  },
  {
    num: 6,
    text: 'Buatlah karya dan lakukan refleksi pembelajaran.',
    bg: 'bg-[#E5F2EE]',
    icon: Lightbulb,
  },
  {
    num: 7,
    text: 'Kerjakan evaluasi akhir untuk mengetahui pemahamanmu.',
    bg: 'bg-[#E9F3EC]',
    icon: FileCheck,
  },
];

const MISSION_ICONS = [Search, Compass, BookOpen, MessageSquare, Lightbulb, Award];

export const BerandaPage: React.FC = () => {
  const { navigateTo, state, userRole, saveStudentProfile } = useLearning();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(state.studentProfile.fullName);
  const [draftClass, setDraftClass] = useState(state.studentProfile.className);
  const [draftAbsen, setDraftAbsen] = useState(state.studentProfile.absenNumber);

  const studentName = state.studentProfile?.fullName?.trim();

  const handleSaveInlineProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim() || !draftClass.trim() || !draftAbsen.trim()) return;
    saveStudentProfile({
      fullName: draftName,
      className: draftClass,
      absenNumber: draftAbsen,
    });
    setEditingProfile(false);
  };

  return (
    <div className="space-y-12">
      {/* Student Profile Welcome Banner (when Murid is logged in) */}
      {userRole === 'murid' && studentName && (
        <section className="bg-[#E9F3EC] rounded-2xl border border-[#C5DEC9] px-5 py-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3D7A55] text-white flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#255238]">Kartu Identitas Detektif Cilik</p>
                <p className="font-display text-base sm:text-lg font-extrabold text-[#1E2D24]">
                  {studentName} · Kelas {state.studentProfile.className} · No. Absen{' '}
                  <span className="tabular-nums">{state.studentProfile.absenNumber}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDraftName(state.studentProfile.fullName);
                setDraftClass(state.studentProfile.className);
                setDraftAbsen(state.studentProfile.absenNumber);
                setEditingProfile((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#C5DEC9] hover:bg-[#FAF8F3] text-xs font-bold text-[#255238] cursor-pointer self-start sm:self-auto"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>{editingProfile ? 'Tutup Edit' : 'Ubah Identitas'}</span>
            </button>
          </div>

          {editingProfile && (
            <form
              onSubmit={handleSaveInlineProfile}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[#C5DEC9]"
            >
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                placeholder="Nama Lengkap"
                required
                className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={draftClass}
                onChange={(e) => setDraftClass(e.target.value)}
                placeholder="Kelas"
                required
                className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={draftAbsen}
                onChange={(e) => setDraftAbsen(e.target.value)}
                placeholder="No. Absen"
                required
                className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm tabular-nums"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </form>
          )}
        </section>
      )}

      {/* Hero Banner */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
              IPAS Fase C (Kelas V–VI SD) · Gizi Seimbang dan Kesehatan Tubuh · Model DHETIK
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E2D24] leading-tight text-balance">
              DETEKTIF ISI PIRINGKU
            </h1>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#C76C24]">
              Misi Menjadi Generasi Sehat!
            </p>
            <p className="text-[15px] sm:text-base text-[#425849] leading-relaxed">
              Detektif Isi Piringku merupakan website pembelajaran interaktif yang mengajakmu
              mengenal berbagai jenis zat gizi, memahami prinsip Isi Piringku, menjelajahi sistem
              pencernaan manusia, dan menerapkan kebiasaan hidup sehat melalui berbagai aktivitas
              yang menyenangkan.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigateTo('pengenalan')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white text-base font-bold transition-colors cursor-pointer"
              >
                <span>Mulai Petualangan</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('misi-1')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[#FDF0C4] hover:bg-[#F6E29D] text-[#4C3A06] text-base font-semibold transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-5 h-5" />
                <span>Langsung ke Misi 1</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#DCE6DC] bg-[#F1F6F1]">
              {!heroImgFailed ? (
                <img
                  src={heroIllustration}
                  alt="Ilustrasi anak-anak SD sebagai detektif cilik mengamati piring makanan bergizi seimbang dengan kaca pembesar"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-auto object-cover aspect-video"
                />
              ) : (
                <div className="aspect-video flex flex-col items-center justify-center p-8 text-center bg-[#E9F3EC]">
                  <span className="text-5xl mb-3" aria-hidden="true">
                    🔍🍽️🥗
                  </span>
                  <p className="font-display text-lg font-bold text-[#255238]">
                    Petualangan Detektif Isi Piringku
                  </p>
                  <p className="text-sm text-[#4A5D50] mt-1">
                    Menyelidiki makanan bergizi, sistem pencernaan, dan hidup sehat.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sapaan Pembuka Nara */}
      <section aria-label="Sapaan Pembuka Nara">
        <NaraGuide
          pose="welcome"
          message={
            studentName
              ? `Halo, ${studentName}! Aku Nara, Detektif Gizi yang akan menemanimu dalam petualangan seru untuk menemukan rahasia makanan bergizi dan tubuh yang sehat. Yuk, ikuti enam misi DHETIK untuk menjadi Detektif Gizi Hebat!`
              : 'Halo, Detektif Cilik! Aku Nara, Detektif Gizi yang akan menemanimu dalam petualangan seru untuk menemukan rahasia makanan bergizi dan tubuh yang sehat. Apakah kamu siap menyelesaikan enam misi dan menjadi Detektif Gizi Hebat?'
          }
        />
      </section>

      {/* Kolom Video Tutorial Penggunaan Website */}
      <TutorialVideoPlayer />

      {/* Petunjuk Penggunaan Website */}
      <section className="space-y-5">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24]">
            Petunjuk Penggunaan Website
          </h2>
          <p className="text-[#4A5D50] mt-1 text-[15px]">
            Ikuti tujuh langkah petualangan di bawah ini agar kamu berhasil menjadi Detektif Gizi
            Hebat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {GUIDE_STEPS.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-[#DCE6DC] p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-extrabold text-[#255238] tabular-nums">
                    Langkah 0{step.num}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl ${step.bg} flex items-center justify-center text-[#1E2D24]`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[15px] text-[#35483C] leading-relaxed font-medium">{step.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pengenalan Enam Misi DHETIK */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24]">
              Alur Petualangan Enam Misi DHETIK
            </h2>
            <p className="text-[#4A5D50] mt-1 text-[15px]">
              Selesaikan keenam misi secara berurutan dari D hingga K untuk membuka lencana Detektif
              Gizi Hebat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('pengenalan')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-semibold transition-colors self-start cursor-pointer"
          >
            <span>Mulai Petualangan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MISSIONS_META.map((mission, index) => {
            const IconComp = MISSION_ICONS[index];
            const done = state.completedMissions[mission.key];
            return (
              <button
                key={mission.key}
                type="button"
                onClick={() => navigateTo(mission.route)}
                className={`text-left bg-white rounded-2xl border ${mission.borderColor} p-5 hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer group`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${mission.accentBg} ${mission.accentText} font-display font-bold text-sm`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>
                        Misi {index + 1} · {mission.letter} ({mission.stageName})
                      </span>
                    </div>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D7A55]">
                        <CheckCircle2 className="w-4 h-4" />
                        Selesai
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1E2D24] group-hover:text-[#3D7A55] transition-colors">
                    {mission.pageTitle}
                  </h3>
                  <p className="text-sm text-[#4A5D50] leading-relaxed">{mission.shortDesc}</p>
                </div>

                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#3D7A55] pt-2 border-t border-[#F0F4F0]">
                  <span>Buka Misi {index + 1}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

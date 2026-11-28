import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  FileSpreadsheet,
  GraduationCap,
  Sparkles,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraAvatarSvg } from './NaraGuide';
import { UpiLogo } from './UpiLogo';

export const RoleSelectorScreen: React.FC = () => {
  const { selectRole, completeStudentLogin, state, soundEnabled, toggleSoundEnabled } =
    useLearning();

  const [step, setStep] = useState<'role' | 'student-form'>('role');
  const [fullName, setFullName] = useState(state.studentProfile.fullName);
  const [className, setClassName] = useState(state.studentProfile.className);
  const [absenNumber, setAbsenNumber] = useState(state.studentProfile.absenNumber);
  const [errorMsg, setErrorMsg] = useState('');

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !className.trim() || !absenNumber.trim()) {
      setErrorMsg(
        'Mohon lengkapi Nama Lengkap Siswa, Kelas, dan Nomor Absen terlebih dahulu sebelum mulai belajar.'
      );
      return;
    }
    setErrorMsg('');
    completeStudentLogin({
      fullName: fullName.trim(),
      className: className.trim(),
      absenNumber: absenNumber.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1E2D24] flex flex-col justify-between px-4 sm:px-6 py-6 sm:py-10">
      {/* Top Institutional Bar + Sound Toggle */}
      <div className="max-w-4xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="bg-white rounded-2xl border border-[#DCE6DC] px-4 py-2.5 flex items-center gap-3 shadow-2xs">
          <UpiLogo size="sm" />
          <span className="hidden sm:inline text-xs font-medium text-[#4A5D50] border-l border-[#DCE6DC] pl-3">
            PGSD · Kampus Daerah Cibiru
          </span>
        </div>

        <button
          type="button"
          onClick={toggleSoundEnabled}
          aria-pressed={soundEnabled}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-xs sm:text-sm font-semibold text-[#35483C] transition-colors cursor-pointer whitespace-nowrap"
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#3D7A55]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#874312]" />
          )}
          <span>Efek Suara: {soundEnabled ? 'Aktif' : 'Nonaktif'}</span>
        </button>
      </div>

      {/* Main Centered Content */}
      <div className="max-w-4xl w-full mx-auto space-y-8 my-auto">
        {step === 'role' ? (
          <>
            {/* Header Welcome */}
            <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 shadow-xs">
              <div className="shrink-0">
                <NaraAvatarSvg pose="welcome" className="w-28 h-28 sm:w-32 sm:h-32" />
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
                  IPAS Fase C (Kelas V–VI SD) · Model Pembelajaran DHETIK
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24] text-balance">
                  DETEKTIF ISI PIRINGKU
                </h1>
                <p className="font-display text-lg sm:text-xl font-bold text-[#C76C24]">
                  Misi Menjadi Generasi Sehat!
                </p>
                <p className="text-sm sm:text-[15px] text-[#425849] leading-relaxed pt-1">
                  “Halo! Sebelum masuk ke halaman beranda, pilih dulu siapa yang sedang mengakses
                  website pembelajaran ini ya!”
                </p>
              </div>
            </div>

            {/* Role Selection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pilihan 1: Murid */}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep('student-form');
                }}
                className="text-left bg-white rounded-3xl border-2 border-[#C5DEC9] hover:border-[#3D7A55] p-6 sm:p-8 transition-all hover:shadow-md flex flex-col justify-between gap-6 cursor-pointer group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#E9F3EC] text-[#255238] flex items-center justify-center">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#3D7A55]">Mode Belajar Siswa</span>
                    <h2 className="font-display text-2xl font-extrabold text-[#1E2D24] group-hover:text-[#3D7A55] transition-colors">
                      Saya Murid (Detektif Cilik)
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#425849] leading-relaxed">
                      Isi identitas dirimu terlebih dahulu, lalu mulai petualangan seru dari
                      Beranda, 6 misi DHETIK, simulasi Isi Piringku, LKPD, hingga evaluasi akhir.
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] group-hover:bg-[#316344] text-white font-bold text-sm sm:text-base self-start transition-colors">
                  <Sparkles className="w-4 h-4" />
                  <span>Pilih Sebagai Murid</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              {/* Pilihan 2: Guru */}
              <button
                type="button"
                onClick={() => selectRole('guru')}
                className="text-left bg-white rounded-3xl border-2 border-[#EED88E] hover:border-[#C79A21] p-6 sm:p-8 transition-all hover:shadow-md flex flex-col justify-between gap-6 cursor-pointer group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDF0C4] text-[#6A5209] flex items-center justify-center">
                    <FileSpreadsheet className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#874312]">Mode Pengelola Kelas</span>
                    <h2 className="font-display text-2xl font-extrabold text-[#1E2D24] group-hover:text-[#874312] transition-colors">
                      Saya Guru (Pendidik)
                    </h2>
                    <p className="text-sm sm:text-[15px] text-[#425849] leading-relaxed">
                      Buka panel guru untuk menghubungkan Google Sheets berisi rekap hasil
                      pekerjaan murid, melihat progres kelas, serta meninjau seluruh halaman belajar.
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E88D48] group-hover:bg-[#D17835] text-white font-bold text-sm sm:text-base self-start transition-colors">
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Buka Panel Guru & Google Sheets</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </div>
          </>
        ) : (
          /* Step 2: Formulir Identitas Awal Siswa */
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-[#C5DEC9] p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-4 border-b border-[#ECEFE9]">
              <div className="shrink-0">
                <NaraAvatarSvg pose="magnifying" className="w-24 h-24 sm:w-28 sm:h-28" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <p className="text-xs font-bold text-[#3D7A55]">
                  Langkah Awal Detektif Cilik
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2D24]">
                  Formulir Identitas Siswa
                </h1>
                <p className="text-sm text-[#425849] leading-relaxed">
                  “Sebelum memasuki halaman utama pembelajaran, kenalan dulu yuk! Isi nama lengkap,
                  kelas, dan nomor absenmu di bawah ini.”
                </p>
              </div>
            </div>

            <form onSubmit={handleStudentSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="student-fullname"
                  className="block text-sm font-bold text-[#1E2D24]"
                >
                  Nama Lengkap Siswa <span className="text-[#C94A5A]">*</span>
                </label>
                <input
                  id="student-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Contoh: Aisyah Putri Pratama"
                  className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-bold text-[#1E2D24]"
                  >
                    Kelas <span className="text-[#C94A5A]">*</span>
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Contoh: V A atau VI B"
                    className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="student-absen"
                    className="block text-sm font-bold text-[#1E2D24]"
                  >
                    Nomor Absen <span className="text-[#C94A5A]">*</span>
                  </label>
                  <input
                    id="student-absen"
                    type="text"
                    inputMode="numeric"
                    value={absenNumber}
                    onChange={(e) => {
                      setAbsenNumber(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Contoh: 12"
                    className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#FDF0C4] border border-[#EED88E] p-3.5 flex items-start gap-2.5 text-[#4C3A06] text-sm font-semibold">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep('role');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#35483C] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-base transition-colors cursor-pointer"
                >
                  <UserCheck className="w-5 h-5" />
                  <span>Mulai Belajar</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Bottom Institutional Attribution */}
      <div className="max-w-4xl w-full mx-auto pt-6 text-center text-xs text-[#4A5D50]">
        Universitas Pendidikan Indonesia (UPI) Kampus Daerah Cibiru · Program Studi PGSD · Desain
        Sistem Pembelajaran Digital
      </div>
    </div>
  );
};

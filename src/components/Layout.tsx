import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronDown, Menu, User, Volume2, VolumeX, X } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { MISSIONS_META } from '../data/curriculumData';
import { PageRoute } from '../types';
import { UpiLogo } from './UpiLogo';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    userRole,
    selectRole,
    route,
    navigateTo,
    state,
    completedCount,
    soundEnabled,
    toggleSoundEnabled,
  } = useLearning();
  const [misiOpen, setMisiOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMisiOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const isMisiRoute = route.startsWith('misi-');

  const nextMission = MISSIONS_META.find((m) => !state.completedMissions[m.key]) || MISSIONS_META[0];
  const progressPercent = Math.round((completedCount / MISSIONS_META.length) * 100);

  const handleNav = (r: PageRoute) => {
    setMisiOpen(false);
    setMobileOpen(false);
    navigateTo(r);
  };

  const studentName = state.studentProfile?.fullName?.trim();
  const studentClass = state.studentProfile?.className?.trim();
  const studentAbsen = state.studentProfile?.absenNumber?.trim();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#1E2D24]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F3]/95 backdrop-blur-sm border-b border-[#DCE6DC] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 lg:gap-5">
          {/* Zone 1: Official UPI Logo + Brand Title */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('pengembang')}
              title="Universitas Pendidikan Indonesia Kampus Cibiru"
              className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#3D7A55] cursor-pointer"
            >
              <UpiLogo size="xs" />
            </button>
            <span className="hidden sm:inline-block h-6 w-px bg-[#DCE6DC]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleNav('beranda')}
              className="text-left font-display text-base sm:text-lg xl:text-xl font-bold tracking-tight text-[#255238] hover:text-[#3D7A55] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3D7A55] rounded-md cursor-pointer"
            >
              Detektif Isi Piringku
            </button>
          </div>

          {/* Zone 2: Clean Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-2.5 xl:gap-4 text-xs xl:text-sm font-medium text-[#425849]"
            aria-label="Navigasi Utama"
          >
            <button
              type="button"
              onClick={() => handleNav('beranda')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'beranda'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => handleNav('pengenalan')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'pengenalan'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Pengenalan
            </button>
            <button
              type="button"
              onClick={() => handleNav('cp-tp')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'cp-tp'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              CP & TP
            </button>

            {/* Misi DHETIK Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMisiOpen((v) => !v)}
                aria-expanded={misiOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isMisiRoute
                    ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                    : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
                }`}
              >
                <span>Misi DHETIK</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${misiOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {misiOpen && (
                <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl border border-[#DCE6DC] shadow-lg p-2 z-50">
                  {MISSIONS_META.map((m, idx) => {
                    const done = state.completedMissions[m.key];
                    const active = route === m.route;
                    return (
                      <button
                        key={m.key}
                        type="button"
                        onClick={() => handleNav(m.route)}
                        className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                          active ? 'bg-[#E9F3EC] text-[#1E2D24]' : 'hover:bg-[#F5F8F5] text-[#35483C]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#3D7A55]">
                            Misi {idx + 1} · {m.letter} – {m.stageName}
                          </div>
                          <div className="text-sm font-semibold truncate">{m.pageTitle}</div>
                        </div>
                        {done && <CheckCircle2 className="w-4 h-4 text-[#3D7A55] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav('materi')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'materi'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => handleNav('aktivitas')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'aktivitas'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Aktivitas
            </button>
            <button
              type="button"
              onClick={() => handleNav('evaluasi')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'evaluasi'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Evaluasi
            </button>
            <button
              type="button"
              onClick={() => handleNav('pengembang')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route === 'pengembang'
                  ? 'border-[#3D7A55] text-[#1E2D24] font-semibold'
                  : 'border-transparent hover:text-[#1E2D24] hover:border-[#C5DEC9]'
              }`}
            >
              Pengembang
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                userRole === 'guru'
                  ? handleNav('guru')
                  : handleNav(
                      completedCount === 6
                        ? 'evaluasi'
                        : route === 'beranda' && completedCount === 0
                        ? 'pengenalan'
                        : nextMission.route
                    )
              }
              className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-xs xl:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {userRole === 'guru'
                ? 'Panel Guru (Sheets)'
                : completedCount === 6
                ? 'Evaluasi Akhir'
                : route === 'beranda' && completedCount === 0
                ? 'Mulai Petualangan'
                : 'Lanjutkan Misi'}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#DCE6DC] bg-white text-[#1E2D24] cursor-pointer"
              aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DCE6DC] bg-white px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleNav('beranda')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'beranda' ? 'bg-[#E9F3EC] text-[#255238]' : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => handleNav('pengenalan')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'pengenalan'
                    ? 'bg-[#E9F3EC] text-[#255238]'
                    : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Pengenalan
              </button>
              <button
                type="button"
                onClick={() => handleNav('cp-tp')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'cp-tp' ? 'bg-[#E9F3EC] text-[#255238]' : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                CP & TP
              </button>
              <button
                type="button"
                onClick={() => handleNav('materi')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'materi' ? 'bg-[#E9F3EC] text-[#255238]' : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Materi
              </button>
              <button
                type="button"
                onClick={() => handleNav('aktivitas')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'aktivitas'
                    ? 'bg-[#E9F3EC] text-[#255238]'
                    : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Aktivitas
              </button>
              <button
                type="button"
                onClick={() => handleNav('evaluasi')}
                className={`px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'evaluasi'
                    ? 'bg-[#E9F3EC] text-[#255238]'
                    : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Evaluasi
              </button>
              <button
                type="button"
                onClick={() => handleNav('pengembang')}
                className={`col-span-2 px-3 py-2.5 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  route === 'pengembang'
                    ? 'bg-[#E9F3EC] text-[#255238]'
                    : 'bg-[#FAF8F3] text-[#35483C]'
                }`}
              >
                Pengembang & Identitas Kampus
              </button>
            </div>

            <div className="pt-2 border-t border-[#ECEFE9]">
              <p className="text-xs font-semibold text-[#4A5D50] mb-2">Misi DHETIK</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {MISSIONS_META.map((m, idx) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => handleNav(m.route)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-left text-sm cursor-pointer ${
                      route === m.route
                        ? 'bg-[#E9F3EC] text-[#255238] font-semibold'
                        : 'bg-[#FAF8F3] text-[#35483C]'
                    }`}
                  >
                    <span>
                      {idx + 1}. {m.letter} – {m.pageTitle}
                    </span>
                    {state.completedMissions[m.key] && (
                      <CheckCircle2 className="w-4 h-4 text-[#3D7A55] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#ECEFE9] flex flex-wrap gap-2">
              {userRole === 'guru' && (
                <button
                  type="button"
                  onClick={() => handleNav('guru')}
                  className="px-3 py-2 rounded-xl text-sm font-bold bg-[#FDF0C4] text-[#6A5209] cursor-pointer"
                >
                  Panel Guru (Google Sheets)
                </button>
              )}
              <button
                type="button"
                onClick={toggleSoundEnabled}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold bg-[#FAF8F3] border border-[#DCE6DC] text-[#35483C] cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#3D7A55]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[#874312]" />
                )}
                <span>Suara: {soundEnabled ? 'Aktif' : 'Nonaktif'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  selectRole(null);
                }}
                className="px-3 py-2 rounded-xl text-sm font-semibold bg-[#FAF8F3] border border-[#DCE6DC] text-[#35483C] cursor-pointer"
              >
                Ganti Peran ({userRole === 'guru' ? 'Guru' : 'Murid'})
              </button>
            </div>
          </div>
        )}
      </header>

      {/* DHETIK Mission Progress + Student Profile + Sound Strip */}
      <div className="bg-white border-b border-[#E5EDE5] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center justify-between md:justify-start gap-x-4 gap-y-1">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-semibold text-[#255238]">
                Progres Misi DHETIK
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#4A5D50] tabular-nums">
                {completedCount}/6 Misi · {progressPercent}%
              </span>
            </div>

            {userRole === 'murid' && studentName && (
              <div className="inline-flex items-center gap-1.5 text-xs text-[#35483C] border-l border-[#DCE6DC] pl-3">
                <User className="w-3.5 h-3.5 text-[#3D7A55] shrink-0" />
                <span className="font-semibold text-[#1E2D24]">{studentName}</span>
                <span aria-hidden="true">·</span>
                <span>Kelas {studentClass || '-'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Absen {studentAbsen || '-'}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-1 max-w-2xl justify-end">
            <div
              className="flex-1 grid grid-cols-6 gap-1.5"
              role="navigation"
              aria-label="Tahapan Misi DHETIK"
            >
              {MISSIONS_META.map((m, idx) => {
                const done = state.completedMissions[m.key];
                const isCurrent = route === m.route;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => navigateTo(m.route)}
                    title={`Misi ${idx + 1}: ${m.stageName} (${m.pageTitle})`}
                    className={`h-8 sm:h-9 rounded-lg px-2 flex items-center justify-center gap-1 text-xs font-bold transition-colors border cursor-pointer ${
                      isCurrent
                        ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                        : done
                        ? 'bg-[#E9F3EC] text-[#255238] border-[#A7CEB4]'
                        : 'bg-[#FAF8F3] text-[#55695B] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                    }`}
                  >
                    <span>{m.letter}</span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleSoundEnabled}
              aria-pressed={soundEnabled}
              title={soundEnabled ? 'Matikan efek suara tombol' : 'Aktifkan efek suara tombol'}
              className="hidden sm:inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 rounded-lg border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] transition-colors shrink-0 cursor-pointer whitespace-nowrap"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#3D7A55]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#874312]" />
              )}
              <span>{soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">{children}</main>

      {/* Clean Institutional Footer */}
      <footer className="border-t border-[#DCE6DC] bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-5 text-sm text-[#4A5D50]">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <UpiLogo size="sm" />
            <div className="sm:border-l sm:border-[#DCE6DC] sm:pl-4 space-y-0.5">
              <div>
                <span className="font-display font-bold text-[#255238]">Detektif Isi Piringku</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>IPAS Fase C (Kelas V–VI SD)</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>Model DHETIK</span>
              </div>
              <p className="text-xs text-[#4A5D50]">
                PGSD · Universitas Pendidikan Indonesia (UPI) Kampus Daerah Cibiru
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium">
            {userRole === 'guru' && (
              <button
                type="button"
                onClick={() => navigateTo('guru')}
                className="font-bold text-[#255238] hover:underline cursor-pointer"
              >
                Panel Guru (Sheets)
              </button>
            )}
            <button
              type="button"
              onClick={() => navigateTo('beranda')}
              className="hover:text-[#1E2D24] cursor-pointer"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('materi')}
              className="hover:text-[#1E2D24] cursor-pointer"
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('aktivitas')}
              className="hover:text-[#1E2D24] cursor-pointer"
            >
              Aktivitas
            </button>
            <button
              type="button"
              onClick={() => navigateTo('evaluasi')}
              className="hover:text-[#1E2D24] cursor-pointer"
            >
              Evaluasi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('pengembang')}
              className="hover:text-[#1E2D24] font-semibold text-[#255238] cursor-pointer"
            >
              Pengembang
            </button>
            <button
              type="button"
              onClick={() => selectRole(null)}
              className="text-[#874312] font-semibold hover:underline cursor-pointer"
            >
              Ganti Peran ({userRole === 'guru' ? 'Guru' : 'Murid'})
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

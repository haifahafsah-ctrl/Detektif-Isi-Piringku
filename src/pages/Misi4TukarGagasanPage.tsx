import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  MessageSquare,
  Settings,
  Users,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';

const DISCUSSION_STEPS = [
  'Berkumpullah bersama anggota kelompok.',
  'Bacalah dan pahami permasalahan Andi.',
  'Gunakan hasil eksplorasi dan LKPD sebagai dasar diskusi.',
  'Sampaikan pendapat secara bergantian.',
  'Susun hasil diskusi kelompok.',
  'Bagikan hasil diskusi melalui Padlet.',
];

const POLITE_RULES = [
  { text: 'Gunakan bahasa yang sopan.', emoji: '🗣️' },
  { text: 'Dengarkan pendapat teman.', emoji: '👂' },
  { text: 'Hargai perbedaan pendapat.', emoji: '🤝' },
  { text: 'Sampaikan pendapat berdasarkan hasil penyelidikan.', emoji: '🔍' },
  { text: 'Berikan tanggapan yang membangun.', emoji: '💡' },
  { text: 'Berpartisipasilah secara aktif.', emoji: '✋' },
  { text: 'Hindari mengejek atau merendahkan pendapat teman.', emoji: '💛' },
];

function sanitizePadletUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export const Misi4TukarGagasanPage: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();
  const [showTeacherConfig, setShowTeacherConfig] = useState(false);
  const [padletInput, setPadletInput] = useState(state.misi4.padletUrl);
  const [padletError, setPadletError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const m4 = state.misi4;
  const validPadletUrl = sanitizePadletUrl(m4.padletUrl);

  const updateM4 = (field: keyof typeof m4, value: string | boolean) => {
    updateState((prev) => ({
      ...prev,
      misi4: {
        ...prev.misi4,
        [field]: value,
      },
    }));
  };

  const savePadletConfig = () => {
    const trimmed = padletInput.trim();
    if (!trimmed) {
      updateM4('padletUrl', '');
      setPadletError('');
      setShowTeacherConfig(false);
      return;
    }
    const valid = sanitizePadletUrl(trimmed);
    if (!valid) {
      setPadletError('Masukkan tautan URL lengkap yang valid, misalnya https://padlet.com/...');
      return;
    }
    updateM4('padletUrl', valid);
    setPadletError('');
    setShowTeacherConfig(false);
  };

  const handleSaveDiscussion = () => {
    updateM4('saved', true);
    markMissionComplete('t');
    setSavedNotice(true);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 4 · Tahap T (Tukar Gagasan)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Ruang Diskusi
        </h1>
      </div>

      <NaraGuide
        pose="discussing"
        message="Detektif hebat tidak bekerja sendirian! Sekarang, saatnya berbagi hasil penyelidikan dan menemukan solusi bersama teman-temanmu."
      />

      {/* Studi Kasus: Misteri Kebiasaan Makan Andi */}
      <section id="diskusi-kelompok" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Ilustrasi Kasus Andi (Custom crisp SVG) */}
          <div className="lg:col-span-5 bg-[#FAF8F3] rounded-2xl border border-[#F2C39A] p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 320 220"
              className="w-full h-auto"
              role="img"
              aria-label="Ilustrasi Andi merasa lemas di meja belajar di sebelah makanan cepat saji dan minuman manis"
            >
              <rect width="320" height="220" rx="16" fill="#FAF8F3" />
              {/* Thought bubble of healthy food */}
              <ellipse cx="220" cy="48" rx="76" ry="34" fill="#E9F3EC" stroke="#A7CEB4" strokeWidth="2" />
              <circle cx="152" cy="76" r="6" fill="#E9F3EC" stroke="#A7CEB4" strokeWidth="2" />
              <circle cx="138" cy="90" r="4" fill="#E9F3EC" stroke="#A7CEB4" strokeWidth="2" />
              <text x="220" y="45" textAnchor="middle" className="text-[20px]">🥦 🍎 💧</text>
              <text x="220" y="65" textAnchor="middle" className="fill-[#255238] text-[10px] font-bold">
                Bagaimana cara memperbaikinya?
              </text>

              {/* Table */}
              <rect x="20" y="152" width="280" height="16" rx="6" fill="#E6C39E" stroke="#874312" strokeWidth="2" />

              {/* Boy (Andi) */}
              <path d="M72 152 C74 124, 126 124, 128 152 Z" fill="#FFFFFF" stroke="#2D4A38" strokeWidth="2" />
              <circle cx="100" cy="108" r="24" fill="#F4C7A1" stroke="#2D4A38" strokeWidth="2" />
              <path d="M76 102 C78 82, 122 82, 124 102 C112 94, 88 94, 76 102 Z" fill="#3B2F2F" />
              {/* Tired eyes & expression */}
              <path d="M87 108 L95 109" stroke="#2D4A38" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M105 109 L113 108" stroke="#2D4A38" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M94 120 Q100 116 106 120" fill="none" stroke="#2D4A38" strokeWidth="2" strokeLinecap="round" />

              {/* Fast food & soda on table */}
              <text x="176" y="146" className="text-[28px]">🍔</text>
              <text x="220" y="146" className="text-[28px]">🍟</text>
              <text x="262" y="146" className="text-[28px]">🥤</text>

              <text x="160" y="198" textAnchor="middle" className="fill-[#874312] text-[12px] font-bold">
                Kasus: Kebiasaan Makan Andi
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-[#8C2B4D]">
              Studi Kasus Kelompok · Analisis Kebiasaan Makan
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24]">
              Misteri Kebiasaan Makan Andi
            </h2>
            <div className="space-y-2.5 text-[15px] sm:text-base text-[#35483C] leading-relaxed bg-[#FAF8F3] rounded-2xl border border-[#DCE6DC] p-4 sm:p-5">
              <p>
                Andi adalah seorang anak yang gemar mengonsumsi makanan cepat saji dan minuman
                manis. Ia jarang mengonsumsi sayur dan buah serta kurang minum air putih.
              </p>
              <p>
                Akhir-akhir ini, Andi sering merasa lemas dan mengalami kesulitan buang air besar.
              </p>
              <p>
                Andi ingin memperbaiki kebiasaan makannya, tetapi belum mengetahui cara yang tepat.
              </p>
            </div>
            <p className="text-sm font-medium text-[#255238]">
              Tugas kelompokmu: Analisis kemungkinan hubungan kebiasaan makan Andi dengan kondisi
              tubuhnya berdasarkan hasil penyelidikanmu sebelumnya (bukan mendiagnosis penyakit).
            </p>
          </div>
        </div>

        {/* Petunjuk Diskusi Kelompok */}
        <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-5 space-y-3">
          <div className="flex items-center gap-2 text-[#255238]">
            <Users className="w-5 h-5" />
            <h3 className="font-display text-lg font-bold">Petunjuk Diskusi Kelompok</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {DISCUSSION_STEPS.map((step, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-[#DCE6DC] p-3 flex items-center gap-2.5 text-sm text-[#1E2D24]"
              >
                <span className="w-6 h-6 rounded-lg bg-[#E9F3EC] text-[#255238] font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                  {i + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aturan Diskusi Santun */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5">
          <HeartHandshake className="w-6 h-6 text-[#3D7A55]" />
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Aturan Diskusi Santun
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {POLITE_RULES.map((rule, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#FCE4EC]/50 border border-[#F2BDCE] p-4 flex items-center gap-3"
            >
              <span className="text-2xl shrink-0" aria-hidden="true">{rule.emoji}</span>
              <p className="text-sm font-semibold text-[#1E2D24]">{rule.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pertanyaan Diskusi */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <MessageSquare className="w-6 h-6 text-[#3D7A55]" />
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Pertanyaan Diskusi Kelompok
          </h2>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="m4-q1" className="block font-semibold text-[15px] text-[#1E2D24]">
              1. Apa permasalahan yang kamu temukan dari kebiasaan makan Andi?
            </label>
            <textarea
              id="m4-q1"
              rows={2}
              value={m4.q1}
              onChange={(e) => updateM4('q1', e.target.value)}
              placeholder="Catat hasil diskusi kelompokmu..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m4-q2" className="block font-semibold text-[15px] text-[#1E2D24]">
              2. Bagaimana kebiasaan makan Andi dapat memengaruhi kesehatan tubuh dan sistem
              pencernaannya?
            </label>
            <textarea
              id="m4-q2"
              rows={3}
              value={m4.q2}
              onChange={(e) => updateM4('q2', e.target.value)}
              placeholder="Hubungkan kekurangan serat dan air putih dengan kerja usus besar serta energi tubuh..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m4-q3" className="block font-semibold text-[15px] text-[#1E2D24]">
              3. Apa saran yang dapat kelompokmu berikan kepada Andi agar memiliki kebiasaan makan
              yang lebih sehat?
            </label>
            <textarea
              id="m4-q3"
              rows={3}
              value={m4.q3}
              onChange={(e) => updateM4('q3', e.target.value)}
              placeholder="Berikan saran menu Isi Piringku, air putih, dan kebiasaan hidup sehat untuk Andi..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
        </div>
      </section>

      {/* Ruang Kolaborasi Padlet */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Ruang Kolaborasi Padlet
            </h2>
            <p className="text-sm text-[#4A5D50] mt-1">
              “Unggah hasil diskusi kelompokmu, bacalah hasil diskusi kelompok lain, kemudian berikan
              tanggapan dengan bahasa yang santun.”
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {validPadletUrl && (
              <a
                href={validPadletUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-xs sm:text-sm font-bold"
              >
                <span>Buka Padlet</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setPadletInput(m4.padletUrl);
                setShowTeacherConfig((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              <span>Pengaturan Tautan Padlet (Guru)</span>
            </button>
          </div>
        </div>

        {/* Teacher Config Drawer */}
        {showTeacherConfig && (
          <div className="rounded-2xl bg-[#FDF0C4]/60 border border-[#EED88E] p-4 space-y-3">
            <p className="text-sm font-bold text-[#4C3A06]">
              Pengaturan Guru: Tautan atau Embed Padlet Kelas
            </p>
            <p className="text-xs text-[#4C3A06]">
              Tempelkan tautan Padlet kelas (contoh: https://padlet.com/namaguru/diskusi-gizi) agar
              Padlet muncul langsung di bawah ini. Kosongkan untuk menghapus tautan.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={padletInput}
                onChange={(e) => setPadletInput(e.target.value)}
                placeholder="https://padlet.com/..."
                className="flex-1 rounded-xl border border-[#C79A21] bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
              <button
                type="button"
                onClick={savePadletConfig}
                className="px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
              >
                Simpan Tautan
              </button>
            </div>
            {padletError && <p className="text-xs font-semibold text-[#8C2B4D]">{padletError}</p>}
          </div>
        )}

        {/* Padlet Embed or Clear Setup Notice */}
        {validPadletUrl ? (
          <div className="rounded-2xl overflow-hidden border border-[#DCE6DC] bg-[#FAF8F3]">
            <iframe
              src={validPadletUrl}
              title="Ruang Kolaborasi Padlet Kelas"
              className="w-full h-[460px] border-0"
              allow="camera;microphone;geolocation"
            />
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-[#C5DEC9] bg-[#FAF8F3] p-6 sm:p-8 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#255238]">
              Padlet Kelas Belum Dihubungkan
            </p>
            <p className="text-sm text-[#4A5D50] max-w-xl mx-auto leading-relaxed">
              Guru perlu menghubungkan tautan Padlet kelas terlebih dahulu melalui tombol{' '}
              <strong>“Pengaturan Tautan Padlet (Guru)”</strong> di atas agar peserta didik dapat
              mengunggah hasil LKPD, membaca hasil diskusi kelompok lain, dan memberi tanggapan.
            </p>
            <ul className="text-xs text-[#4A5D50] max-w-md mx-auto text-left list-disc list-inside space-y-1 pt-1">
              <li>Mengunggah hasil LKPD kelompok (file unduhan dari Misi 3).</li>
              <li>Membagikan hasil diskusi kasus Andi.</li>
              <li>Membaca dan menanggapi gagasan kelompok lain dengan santun.</li>
            </ul>
          </div>
        )}
      </section>

      {/* Catatan Hasil Tukar Gagasan */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
          Catatan Hasil Tukar Gagasan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="m4-findings" className="block font-semibold text-sm text-[#1E2D24]">
              1. Temuan kelompok kami
            </label>
            <textarea
              id="m4-findings"
              rows={3}
              value={m4.findings}
              onChange={(e) => updateM4('findings', e.target.value)}
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m4-peer" className="block font-semibold text-sm text-[#1E2D24]">
              2. Gagasan menarik dari kelompok lain
            </label>
            <textarea
              id="m4-peer"
              rows={3}
              value={m4.peerIdeas}
              onChange={(e) => updateM4('peerIdeas', e.target.value)}
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m4-feedback" className="block font-semibold text-sm text-[#1E2D24]">
              3. Saran yang kami peroleh
            </label>
            <textarea
              id="m4-feedback"
              rows={3}
              value={m4.feedbackReceived}
              onChange={(e) => updateM4('feedbackReceived', e.target.value)}
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m4-revision" className="block font-semibold text-sm text-[#1E2D24]">
              4. Perbaikan hasil diskusi kelompok kami
            </label>
            <textarea
              id="m4-revision"
              rows={3}
              value={m4.revision}
              onChange={(e) => updateM4('revision', e.target.value)}
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSaveDiscussion}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-sm sm:text-base cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan Hasil Diskusi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                handleSaveDiscussion();
                navigateTo('misi-5');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white font-bold text-sm sm:text-base cursor-pointer"
            >
              <span>Lanjutkan ke Misi 5</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {(m4.saved || savedNotice) && (
            <span className="text-xs font-semibold text-[#3D7A55]">
              Hasil diskusi tersimpan di perangkat ini (penyimpanan lokal).
            </span>
          )}
        </div>
      </section>

      <PageNavFooter
        prevRoute="misi-3"
        prevLabel="Sebelumnya"
        nextRoute="misi-5"
        nextLabel="Lanjutkan ke Misi 5"
        onBeforeNext={() => markMissionComplete('t')}
      />
    </div>
  );
};

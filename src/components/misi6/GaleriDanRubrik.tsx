import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { RUBRIC_ASPECTS } from '../../data/curriculumData';

export const GaleriDanRubrik: React.FC = () => {
  const { state, updateState } = useLearning();
  const [authorName, setAuthorName] = useState(state.misi6.studentOrGroup || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileInfo, setFileInfo] = useState<{
    name: string;
    type: 'image' | 'pdf';
    dataUrl?: string;
  } | null>(null);
  const [uploadMsg, setUploadMsg] = useState('');

  const [showPadletConfig, setShowPadletConfig] = useState(false);
  const [padletInput, setPadletInput] = useState(state.misi6.galleryPadletUrl);

  const m6 = state.misi6;
  const rubricTotal =
    m6.rubric.aspect1 + m6.rubric.aspect2 + m6.rubric.aspect3 + m6.rubric.aspect4;
  const rubricScore = Math.round((rubricTotal / 16) * 100);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type === 'application/pdf') {
      setFileInfo({ name: file.name, type: 'pdf' });
      return;
    }
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setFileInfo({
          name: file.name,
          type: 'image',
          dataUrl: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !title.trim()) {
      setUploadMsg('Lengkapi nama peserta didik/kelompok dan judul karya terlebih dahulu.');
      return;
    }
    const newItem = {
      id: `work-${Date.now()}`,
      authorName: authorName.trim(),
      title: title.trim(),
      description: description.trim() || 'Karya Menu Sehat Detektif Gizi.',
      fileName: fileInfo?.name || 'Karya_Digital',
      fileType: fileInfo?.type || ('image' as const),
      dataUrl: fileInfo?.dataUrl,
      createdAt: new Date().toLocaleDateString('id-ID'),
    };
    updateState((prev) => ({
      ...prev,
      misi6: {
        ...prev.misi6,
        galleryWorks: [newItem, ...prev.misi6.galleryWorks],
      },
    }));
    setTitle('');
    setDescription('');
    setFileInfo(null);
    setUploadMsg('Karya berhasil ditambahkan ke galeri lokal perangkat ini.');
  };

  const removeWork = (id: string) => {
    updateState((prev) => ({
      ...prev,
      misi6: {
        ...prev.misi6,
        galleryWorks: prev.misi6.galleryWorks.filter((w) => w.id !== id),
      },
    }));
  };

  let validGalleryPadlet: string | null = null;
  try {
    if (m6.galleryPadletUrl.trim()) {
      const u = new URL(m6.galleryPadletUrl.trim());
      if (u.protocol === 'https:' || u.protocol === 'http:') validGalleryPadlet = u.toString();
    }
  } catch {
    validGalleryPadlet = null;
  }

  return (
    <div className="space-y-8 no-print">
      {/* Galeri Karya Peserta Didik */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Galeri Karya Peserta Didik
            </h2>
            <p className="text-sm text-[#4A5D50] mt-1">
              Unggah foto poster, gambar, atau file PDF karyamu di perangkat ini, atau kumpulkan ke
              galeri Padlet kelas yang disediakan guru.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPadletInput(m6.galleryPadletUrl);
              setShowPadletConfig((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer self-start"
          >
            <Settings className="w-4 h-4" />
            <span>Pengaturan Galeri Padlet (Guru)</span>
          </button>
        </div>

        {/* Privasi & Pengaturan Guru */}
        <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 text-xs sm:text-sm text-[#255238]">
          <strong>Perlindungan Privasi:</strong> Karya yang diunggah di halaman ini hanya tersimpan
          secara lokal di browser perangkat ini dan tidak dipublikasikan ke internet secara terbuka.
          Untuk pengumpulan bersama di kelas, guru dapat menghubungkan Padlet kelas yang aksesnya
          diatur oleh guru.
        </div>

        {showPadletConfig && (
          <div className="rounded-2xl bg-[#FDF0C4]/60 border border-[#EED88E] p-4 space-y-2">
            <p className="text-sm font-bold text-[#4C3A06]">
              Pengaturan Guru: Tautan Padlet Pengumpulan Karya Kelas
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={padletInput}
                onChange={(e) => setPadletInput(e.target.value)}
                placeholder="https://padlet.com/..."
                className="flex-1 rounded-xl border border-[#C79A21] bg-white px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={() => {
                  updateState((prev) => ({
                    ...prev,
                    misi6: { ...prev.misi6, galleryPadletUrl: padletInput.trim() },
                  }));
                  setShowPadletConfig(false);
                }}
                className="px-4 py-2 rounded-xl bg-[#3D7A55] text-white text-sm font-bold cursor-pointer"
              >
                Simpan Tautan
              </button>
            </div>
          </div>
        )}

        {validGalleryPadlet && (
          <div className="rounded-2xl border border-[#C5DEC9] bg-[#FAF8F3] p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display font-bold text-base text-[#255238]">
                Galeri Padlet Kelas Terhubung
              </p>
              <p className="text-xs text-[#4A5D50]">
                Unggah poster hasil unduhanmu ke papan Padlet kelas agar dapat diapresiasi guru dan teman.
              </p>
            </div>
            <a
              href={validGalleryPadlet}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D7A55] text-white text-sm font-bold"
            >
              <span>Buka Galeri Padlet</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Formulir Unggah Karya */}
        <form
          onSubmit={handleUploadSubmit}
          className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-5 space-y-4"
        >
          <h3 className="font-display text-lg font-bold text-[#1E2D24]">
            Formulir Unggah Karya (Penyimpanan Perangkat Ini)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="gal-author" className="block text-xs font-semibold text-[#35483C]">
                Nama Peserta Didik / Kelompok
              </label>
              <input
                id="gal-author"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Nama kamu atau kelompok"
                className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="gal-title" className="block text-xs font-semibold text-[#35483C]">
                Judul Karya
              </label>
              <input
                id="gal-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Menu Sehat Harian Kelompok 2"
                className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="gal-desc" className="block text-xs font-semibold text-[#35483C]">
              Deskripsi Singkat Karya
            </label>
            <textarea
              id="gal-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ceritakan secara singkat keunggulan menu sehat yang kamu buat..."
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C5DEC9] bg-white hover:bg-[#E9F3EC] text-sm font-semibold text-[#255238] cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>{fileInfo ? `File: ${fileInfo.name}` : 'Pilih Foto, Gambar, atau PDF'}</span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Unggah ke Galeri</span>
            </button>
          </div>

          {uploadMsg && <p className="text-xs font-semibold text-[#3D7A55]">{uploadMsg}</p>}
        </form>

        {/* Tampilan Galeri */}
        {m6.galleryWorks.length === 0 ? (
          <p className="text-sm text-[#4A5D50] text-center py-6">
            Belum ada karya yang diunggah pada perangkat ini. Buat poster menu sehat di atas atau
            unggah file karyamu melalui formulir!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {m6.galleryWorks.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  {item.dataUrl ? (
                    <img
                      src={item.dataUrl}
                      alt={item.title}
                      className="w-full h-40 object-cover rounded-xl border border-[#DCE6DC]"
                    />
                  ) : (
                    <div className="w-full h-32 rounded-xl bg-[#E9F3EC] border border-[#C5DEC9] flex flex-col items-center justify-center text-[#255238] p-3 text-center">
                      {item.fileType === 'pdf' ? (
                        <FileText className="w-8 h-8 mb-1" />
                      ) : (
                        <ImageIcon className="w-8 h-8 mb-1" />
                      )}
                      <span className="text-xs font-semibold truncate max-w-full">
                        {item.fileName}
                      </span>
                    </div>
                  )}

                  <div>
                    <h4 className="font-display font-bold text-base text-[#1E2D24]">{item.title}</h4>
                    <p className="text-xs text-[#3D7A55] font-semibold">
                      {item.authorName} · {item.createdAt}
                    </p>
                    <p className="text-xs text-[#4A5D50] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeWork(item.id)}
                  className="self-end inline-flex items-center gap-1 text-xs font-semibold text-[#8C2B4D] hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Rubrik Penilaian Karya */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#EDE7F6] text-[#4B3482] flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
                Rubrik Penilaian Karya (Panduan Guru)
              </h2>
              <p className="text-sm text-[#4A5D50]">
                Pilih skor 1–4 pada setiap aspek untuk menghitung nilai karya secara otomatis.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#E9F3EC] border border-[#C5DEC9] px-5 py-3 text-right">
            <p className="text-xs font-semibold text-[#255238]">
              Total Skor: <span className="tabular-nums">{rubricTotal}/16</span>
            </p>
            <p className="font-display text-2xl font-extrabold text-[#1E2D24] tabular-nums">
              Nilai: {rubricScore}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RUBRIC_ASPECTS.map((aspect) => {
            const currentScore = m6.rubric[aspect.id];
            return (
              <div
                key={aspect.id}
                className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-base text-[#1E2D24]">
                    {aspect.title}
                  </h3>
                  <span className="text-xs font-bold text-[#3D7A55] tabular-nums">
                    Skor: {currentScore}/4
                  </span>
                </div>
                <div className="space-y-1.5">
                  {aspect.levels.map((lvl) => {
                    const selected = currentScore === lvl.score;
                    return (
                      <button
                        key={lvl.score}
                        type="button"
                        onClick={() =>
                          updateState((prev) => ({
                            ...prev,
                            misi6: {
                              ...prev.misi6,
                              rubric: { ...prev.misi6.rubric, [aspect.id]: lvl.score },
                            },
                          }))
                        }
                        className={`w-full text-left rounded-xl border px-3 py-2 text-xs sm:text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${
                          selected
                            ? 'bg-[#3D7A55] text-white border-[#3D7A55] font-semibold'
                            : 'bg-white text-[#35483C] border-[#DCE6DC] hover:bg-[#E9F3EC]'
                        }`}
                      >
                        <span className="font-bold shrink-0 tabular-nums">Skor {lvl.score}:</span>
                        <span>{lvl.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#4A5D50]">
          Rumus penilaian: Nilai karya = (Skor yang diperoleh ÷ 16) × 100. Rubrik ini digunakan guru
          untuk menilai hasil karya peserta didik.
        </p>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { DIGESTIVE_ORGANS } from '../../data/curriculumData';

export const LkpdInteraktif: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();
  const [savedNotice, setSavedNotice] = useState(false);

  const lkpd = state.misi3.lkpd;

  const updateLkpdField = <K extends keyof typeof lkpd>(key: K, value: (typeof lkpd)[K]) => {
    updateState((prev) => ({
      ...prev,
      misi3: {
        ...prev.misi3,
        lkpd: {
          ...prev.misi3.lkpd,
          [key]: value,
        },
      },
    }));
  };

  const updateObservation = (
    idx: number,
    field: 'foodName' | 'nutrients' | 'benefits' | 'plateGroup',
    value: string
  ) => {
    const next = lkpd.observations.map((row, i) =>
      i === idx ? { ...row, [field]: value } : row
    );
    updateLkpdField('observations', next);
  };

  const addObservationRow = () => {
    const next = [
      ...lkpd.observations,
      {
        id: `obs-${Date.now()}`,
        foodName: '',
        nutrients: '',
        benefits: '',
        plateGroup: '',
      },
    ];
    updateLkpdField('observations', next);
  };

  const removeObservationRow = (idx: number) => {
    if (lkpd.observations.length <= 5) return;
    updateLkpdField(
      'observations',
      lkpd.observations.filter((_, i) => i !== idx)
    );
  };

  const updateOrganNote = (organId: string, field: 'process' | 'func', value: string) => {
    updateLkpdField('organNotes', {
      ...lkpd.organNotes,
      [organId]: {
        ...lkpd.organNotes[organId],
        [field]: value,
      },
    });
  };

  const handleSaveLkpd = () => {
    updateLkpdField('saved', true);
    markMissionComplete('e');
    setSavedNotice(true);
  };

  const handlePrintLkpd = () => {
    handleSaveLkpd();
    window.print();
  };

  const handleDownloadLkpd = () => {
    handleSaveLkpd();
    const esc = (str: string) =>
      (str || '-')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const obsRows = lkpd.observations
      .map(
        (r, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${esc(r.foodName)}</td>
          <td>${esc(r.nutrients)}</td>
          <td>${esc(r.benefits)}</td>
          <td>${esc(r.plateGroup)}</td>
        </tr>`
      )
      .join('');

    const organRows = DIGESTIVE_ORGANS.map((o) => {
      const note = lkpd.organNotes[o.id] || { process: '', func: '' };
      return `
        <tr>
          <td>${o.order}. ${esc(o.name)}</td>
          <td>${esc(note.process)}</td>
          <td>${esc(note.func)}</td>
        </tr>`;
    }).join('');

    const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<title>LKPD Detektif Gizi - ${esc(lkpd.groupName || 'Kelompok')}</title>
<style>
  body { font-family: Arial, sans-serif; color: #1E2D24; padding: 28px; line-height: 1.5; }
  h1, h2 { color: #255238; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0 24px; }
  th, td { border: 1px solid #B7CEBE; padding: 8px 10px; text-align: left; font-size: 13px; }
  th { background: #E9F3EC; }
  .box { border: 1px solid #B7CEBE; border-radius: 8px; padding: 12px; background: #FAF8F3; margin-bottom: 16px; }
</style>
</head>
<body>
  <h1>LKPD Interaktif: Catatan Penyelidikan Detektif Gizi</h1>
  <div class="box">
    <p><strong>Nama Kelompok:</strong> ${esc(lkpd.groupName)}</p>
    <p><strong>Nama Anggota:</strong> ${esc(lkpd.members)}</p>
    <p><strong>Kelas:</strong> ${esc(lkpd.className)}</p>
    <p><strong>Tanggal Kegiatan:</strong> ${esc(lkpd.date)}</p>
  </div>
  <h2>Kegiatan 1 – Mengamati Makanan</h2>
  <table>
    <thead><tr><th>No</th><th>Nama Makanan</th><th>Kandungan Zat Gizi</th><th>Manfaat bagi Tubuh</th><th>Kelompok Isi Piringku</th></tr></thead>
    <tbody>${obsRows}</tbody>
  </table>
  <h2>Kegiatan 2 – Menyelidiki Perjalanan Makanan</h2>
  <table>
    <thead><tr><th>Organ Pencernaan</th><th>Proses yang Terjadi</th><th>Fungsi Organ</th></tr></thead>
    <tbody>${organRows}</tbody>
  </table>
  <h2>Kegiatan 3 – Menghubungkan Hasil Penyelidikan</h2>
  <div class="box">
    <p><strong>Makanan:</strong> ${esc(lkpd.flowChart.makanan)}</p>
    <p><strong>Proses Pencernaan:</strong> ${esc(lkpd.flowChart.pencernaan)}</p>
    <p><strong>Penyerapan Zat Gizi:</strong> ${esc(lkpd.flowChart.penyerapan)}</p>
    <p><strong>Manfaat bagi Tubuh:</strong> ${esc(lkpd.flowChart.manfaat)}</p>
  </div>
  <h2>Kegiatan 4 – Kesimpulan Sementara</h2>
  <div class="box">
    <p>Berdasarkan hasil penyelidikan kelompok kami, makanan bergizi seimbang berperan penting bagi kesehatan tubuh karena ${esc(lkpd.conclusion)}</p>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LKPD_Detektif_Gizi_${(lkpd.groupName || 'Kelompok').replace(/\s+/g, '_')}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="lkpd-interaktif"
      className="bg-white rounded-3xl border border-[#C5DEC9] p-6 sm:p-8 space-y-8 print-only-clean"
    >
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#3D7A55]">
          LKPD Interaktif Kelompok · Penyelidikan Terbimbing
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24]">
          Catatan Penyelidikan Detektif Gizi
        </h3>
        <p className="text-sm text-[#4A5D50]">
          Diskusikan dan catat hasil penyelidikan kelompokmu di bawah ini. Kamu dapat menyimpan,
          mencetak, atau mengunduh hasilnya untuk dibagikan pada tahap Ruang Diskusi.
        </p>
      </div>

      {/* Identitas Kelompok */}
      <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-5 space-y-4">
        <h4 className="font-display text-lg font-bold text-[#255238]">Identitas Kelompok</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="lkpd-group" className="block text-xs font-semibold text-[#35483C]">
              Nama Kelompok
            </label>
            <input
              id="lkpd-group"
              type="text"
              value={lkpd.groupName}
              onChange={(e) => updateLkpdField('groupName', e.target.value)}
              placeholder="Contoh: Kelompok Wortel Sehat"
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="lkpd-class" className="block text-xs font-semibold text-[#35483C]">
              Kelas
            </label>
            <input
              id="lkpd-class"
              type="text"
              value={lkpd.className}
              onChange={(e) => updateLkpdField('className', e.target.value)}
              placeholder="Contoh: V A / VI B"
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="lkpd-members" className="block text-xs font-semibold text-[#35483C]">
              Nama Anggota Kelompok
            </label>
            <input
              id="lkpd-members"
              type="text"
              value={lkpd.members}
              onChange={(e) => updateLkpdField('members', e.target.value)}
              placeholder="Contoh: Siti, Budi, Raka, Dina"
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="lkpd-date" className="block text-xs font-semibold text-[#35483C]">
              Tanggal Kegiatan
            </label>
            <input
              id="lkpd-date"
              type="date"
              value={lkpd.date}
              onChange={(e) => updateLkpdField('date', e.target.value)}
              className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
        </div>
      </div>

      {/* Kegiatan 1 - Mengamati Makanan */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-xl font-bold text-[#1E2D24]">
              Kegiatan 1 – Mengamati Makanan
            </h4>
            <p className="text-sm text-[#4A5D50]">
              Amati makanan pada ilustrasi website atau makanan nyata yang disediakan guru, lalu catat
              minimal 5 makanan di kartu pengamatan berikut.
            </p>
          </div>
          <button
            type="button"
            onClick={addObservationRow}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E9F3EC] hover:bg-[#DCECE1] text-[#255238] text-xs font-bold cursor-pointer no-print"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Catatan Pengamatan</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lkpd.observations.map((row, idx) => (
            <div
              key={row.id}
              className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#255238] tabular-nums">
                  Catatan Makanan #{idx + 1}
                </span>
                {idx >= 5 && (
                  <button
                    type="button"
                    onClick={() => removeObservationRow(idx)}
                    aria-label={`Hapus catatan ${idx + 1}`}
                    className="text-xs text-[#8C2B4D] hover:underline inline-flex items-center gap-1 cursor-pointer no-print"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={row.foodName}
                  onChange={(e) => updateObservation(idx, 'foodName', e.target.value)}
                  placeholder="Nama makanan (mis. Tempe)"
                  className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                />
                <select
                  value={row.plateGroup}
                  onChange={(e) => updateObservation(idx, 'plateGroup', e.target.value)}
                  className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                >
                  <option value="">Kelompok Isi Piringku...</option>
                  <option value="Makanan Pokok">Makanan Pokok (1/3)</option>
                  <option value="Lauk-Pauk">Lauk-Pauk (1/6)</option>
                  <option value="Sayuran">Sayuran (1/3)</option>
                  <option value="Buah-Buahan">Buah-Buahan (1/6)</option>
                  <option value="Minuman / Air Putih">Air Putih</option>
                </select>
              </div>
              <input
                type="text"
                value={row.nutrients}
                onChange={(e) => updateObservation(idx, 'nutrients', e.target.value)}
                placeholder="Kandungan zat gizi (mis. Protein, mineral)"
                className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
              <input
                type="text"
                value={row.benefits}
                onChange={(e) => updateObservation(idx, 'benefits', e.target.value)}
                placeholder="Manfaat bagi tubuh..."
                className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Kegiatan 2 - Menyelidiki Perjalanan Makanan */}
      <div className="space-y-4">
        <h4 className="font-display text-xl font-bold text-[#1E2D24]">
          Kegiatan 2 – Menyelidiki Perjalanan Makanan
        </h4>
        <p className="text-sm text-[#4A5D50]">
          Berdasarkan pengamatanmu pada simulasi sistem pencernaan di Pos 3, catat proses dan fungsi
          setiap organ pencernaan di bawah ini.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Panduan Diagram Mini */}
          <div className="lg:col-span-4 rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-4 space-y-2">
            <p className="text-xs font-bold text-[#255238] text-center">
              Panduan Urutan Sistem Pencernaan
            </p>
            <div className="space-y-1.5">
              {DIGESTIVE_ORGANS.map((org) => (
                <div
                  key={org.id}
                  className="flex items-center gap-2 bg-white rounded-xl border border-[#DCE6DC] px-3 py-1.5 text-xs font-semibold text-[#1E2D24]"
                >
                  <span
                    className="w-5 h-5 rounded-full text-white flex items-center justify-center text-[11px] shrink-0"
                    style={{ backgroundColor: org.colorHex }}
                  >
                    {org.order}
                  </span>
                  <span>{org.name}</span>
                  <span className="text-[#4A5D50] font-normal ml-auto">{org.shortRole}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kartu Isian Organ */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DIGESTIVE_ORGANS.map((organ) => {
              const note = lkpd.organNotes[organ.id] || { process: '', func: '' };
              return (
                <div
                  key={organ.id}
                  className="rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] p-3.5 space-y-2"
                >
                  <p className="font-display font-bold text-sm text-[#1E2D24]">
                    {organ.order}. {organ.name}
                  </p>
                  <input
                    type="text"
                    value={note.process}
                    onChange={(e) => updateOrganNote(organ.id, 'process', e.target.value)}
                    placeholder="Proses yang terjadi..."
                    className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3 py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                  />
                  <input
                    type="text"
                    value={note.func}
                    onChange={(e) => updateOrganNote(organ.id, 'func', e.target.value)}
                    placeholder="Fungsi organ..."
                    className="w-full rounded-xl border border-[#C5DEC9] bg-white px-3 py-1.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Kegiatan 3 - Menghubungkan Hasil Penyelidikan */}
      <div className="space-y-4">
        <h4 className="font-display text-xl font-bold text-[#1E2D24]">
          Kegiatan 3 – Menghubungkan Hasil Penyelidikan
        </h4>
        <p className="text-sm text-[#4A5D50]">
          Lengkapi bagan alur berikut untuk menjelaskan hubungan makanan, pencernaan, penyerapan zat
          gizi, dan manfaatnya bagi kesehatan tubuh.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
          {[
            {
              key: 'makanan' as const,
              title: '1. Makanan',
              hint: 'Contoh makanan bergizi & zat gizinya',
              bg: 'bg-[#FDF0C4]/60',
            },
            {
              key: 'pencernaan' as const,
              title: '2. Proses Pencernaan',
              hint: 'Diolah dari mulut hingga lambung & usus',
              bg: 'bg-[#FDE4CF]/60',
            },
            {
              key: 'penyerapan' as const,
              title: '3. Penyerapan Zat Gizi',
              hint: 'Diserap di usus halus menjadi zat sederhana',
              bg: 'bg-[#E9F3EC]',
            },
            {
              key: 'manfaat' as const,
              title: '4. Manfaat bagi Tubuh',
              hint: 'Energi, pertumbuhan, daya tahan tubuh',
              bg: 'bg-[#EDE7F6]/70',
            },
          ].map((step) => (
            <div
              key={step.key}
              className={`rounded-2xl border border-[#DCE6DC] ${step.bg} p-4 flex flex-col gap-2`}
            >
              <p className="font-display font-bold text-sm text-[#1E2D24]">{step.title}</p>
              <textarea
                rows={3}
                value={lkpd.flowChart[step.key]}
                onChange={(e) =>
                  updateLkpdField('flowChart', {
                    ...lkpd.flowChart,
                    [step.key]: e.target.value,
                  })
                }
                placeholder={step.hint}
                className="w-full flex-1 rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Kegiatan 4 - Kesimpulan Sementara */}
      <div className="space-y-3">
        <h4 className="font-display text-xl font-bold text-[#1E2D24]">
          Kegiatan 4 – Kesimpulan Sementara
        </h4>
        <div className="rounded-2xl bg-[#FAF8F3] border border-[#C5DEC9] p-4 space-y-2">
          <label htmlFor="lkpd-conclusion" className="block font-semibold text-sm sm:text-[15px] text-[#1E2D24]">
            “Berdasarkan hasil penyelidikan kelompok kami, makanan bergizi seimbang berperan penting
            bagi kesehatan tubuh karena ....”
          </label>
          <textarea
            id="lkpd-conclusion"
            rows={3}
            value={lkpd.conclusion}
            onChange={(e) => updateLkpdField('conclusion', e.target.value)}
            placeholder="Lanjutkan kalimat kesimpulan kelompokmu di sini..."
            className="w-full rounded-xl border border-[#C5DEC9] bg-white px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
          />
        </div>
      </div>

      {/* Tombol Aksi LKPD */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#ECEFE9] no-print">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveLkpd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simpan LKPD</span>
          </button>
          <button
            type="button"
            onClick={handlePrintLkpd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#1E2D24] cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak LKPD</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadLkpd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#1E2D24] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Hasil LKPD</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            handleSaveLkpd();
            navigateTo('misi-4');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white text-sm font-bold cursor-pointer"
        >
          <span>Lanjut ke Ruang Diskusi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {(lkpd.saved || savedNotice) && (
        <p className="text-xs font-semibold text-[#3D7A55] no-print">
          LKPD tersimpan di perangkat ini (penyimpanan lokal browser). Gunakan tombol Unduh Hasil LKPD
          jika ingin mengunggahnya ke Padlet kelas pada Misi 4.
        </p>
      )}
    </section>
  );
};

import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  Plus,
  Printer,
} from 'lucide-react';
import { useLearning } from '../../context/LearningContext';
import { MealPlanSelection, PlateCategory } from '../../types';

type MealPeriod = 'breakfast' | 'lunch' | 'dinner';
type FoodGroupKey = PlateCategory | 'air';

const MEAL_LABELS: Record<MealPeriod, string> = {
  breakfast: 'Menu Sarapan',
  lunch: 'Menu Makan Siang',
  dinner: 'Menu Makan Malam',
};

const GROUP_OPTIONS: Array<{
  key: FoodGroupKey;
  title: string;
  items: Array<{ name: string; emoji: string }>;
  bg: string;
}> = [
  {
    key: 'pokok',
    title: 'Makanan Pokok',
    bg: 'bg-[#FDF0C4]',
    items: [
      { name: 'Nasi', emoji: '🍚' },
      { name: 'Jagung', emoji: '🌽' },
      { name: 'Kentang', emoji: '🥔' },
      { name: 'Singkong', emoji: '🍠' },
      { name: 'Ubi Jalar', emoji: '🍠' },
    ],
  },
  {
    key: 'lauk',
    title: 'Lauk-Pauk',
    bg: 'bg-[#FDE4CF]',
    items: [
      { name: 'Ikan Pepes', emoji: '🐟' },
      { name: 'Tempe', emoji: '🫘' },
      { name: 'Tahu', emoji: '🧈' },
      { name: 'Telur', emoji: '🥚' },
      { name: 'Ayam', emoji: '🍗' },
    ],
  },
  {
    key: 'sayur',
    title: 'Sayuran',
    bg: 'bg-[#E9F3EC]',
    items: [
      { name: 'Sayur Asem', emoji: '🍲' },
      { name: 'Bayam', emoji: '🥬' },
      { name: 'Wortel', emoji: '🥕' },
      { name: 'Kangkung', emoji: '🌿' },
      { name: 'Lalapan / Karedok', emoji: '🥗' },
    ],
  },
  {
    key: 'buah',
    title: 'Buah-Buahan',
    bg: 'bg-[#FCE4EC]',
    items: [
      { name: 'Pisang', emoji: '🍌' },
      { name: 'Pepaya', emoji: '🥭' },
      { name: 'Jeruk', emoji: '🍊' },
      { name: 'Apel', emoji: '🍎' },
      { name: 'Semangka', emoji: '🍉' },
    ],
  },
  {
    key: 'air',
    title: 'Air Putih',
    bg: 'bg-[#E5F2EE]',
    items: [{ name: 'Air Putih', emoji: '💧' }],
  },
];

export const ProyekMenuSehat: React.FC = () => {
  const { state, updateState } = useLearning();
  const [activeMeal, setActiveMeal] = useState<MealPeriod>('breakfast');
  const [customName, setCustomName] = useState('');
  const [customGroup, setCustomGroup] = useState<FoodGroupKey>('pokok');
  const [viewPoster, setViewPoster] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const m6 = state.misi6;

  const toggleFoodInMeal = (meal: MealPeriod, group: FoodGroupKey, foodName: string) => {
    updateState((prev) => {
      const currentList = prev.misi6[meal][group];
      const exists = currentList.includes(foodName);
      const nextList = exists
        ? currentList.filter((item) => item !== foodName)
        : [...currentList, foodName];
      return {
        ...prev,
        misi6: {
          ...prev.misi6,
          [meal]: {
            ...prev.misi6[meal],
            [group]: nextList,
          },
        },
      };
    });
  };

  const addCustomFood = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customName.trim();
    if (!trimmed) return;
    updateState((prev) => ({
      ...prev,
      misi6: {
        ...prev.misi6,
        customFoods: [...prev.misi6.customFoods, { name: trimmed, category: customGroup }],
        [activeMeal]: {
          ...prev.misi6[activeMeal],
          [customGroup]: prev.misi6[activeMeal][customGroup].includes(trimmed)
            ? prev.misi6[activeMeal][customGroup]
            : [...prev.misi6[activeMeal][customGroup], trimmed],
        },
      },
    }));
    setCustomName('');
  };

  const formatMealSummary = (selection: MealPlanSelection) => {
    const all = [
      ...selection.pokok,
      ...selection.lauk,
      ...selection.sayur,
      ...selection.buah,
      ...selection.air,
    ];
    return all.length > 0 ? all.join(', ') : 'Belum dipilih';
  };

  const handleSaveWork = () => {
    const summaryText = `Sarapan: ${formatMealSummary(m6.breakfast)} | Makan Siang: ${formatMealSummary(
      m6.lunch
    )} | Makan Malam: ${formatMealSummary(m6.dinner)}`;
    const newPosterEntry = {
      id: `poster-${Date.now()}`,
      authorName: m6.studentOrGroup || 'Detektif Gizi',
      title: 'Menu Sehat Detektif Gizi',
      description: summaryText,
      fileName: 'Poster_Menu_Sehat_Digital',
      fileType: 'poster' as const,
      createdAt: new Date().toLocaleDateString('id-ID'),
    };
    updateState((prev) => ({
      ...prev,
      misi6: {
        ...prev.misi6,
        posterSaved: true,
        galleryWorks: [
          newPosterEntry,
          ...prev.misi6.galleryWorks.filter((g) => g.fileType !== 'poster'),
        ],
      },
    }));
    setSavedBanner(true);
    setViewPoster(true);
  };

  const handleDownloadPoster = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 1280;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FAF8F3';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header band
    ctx.fillStyle = '#3D7A55';
    ctx.fillRect(0, 0, canvas.width, 160);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 40px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MENU SEHAT DETEKTIF GIZI', 500, 72);

    ctx.font = '24px sans-serif';
    ctx.fillStyle = '#FDF0C4';
    ctx.fillText(`Karya: ${m6.studentOrGroup || 'Detektif Cilik'}`, 500, 120);

    const drawCard = (y: number, h: number, title: string, lines: string[], bg: string) => {
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#C5DEC9';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(60, y, 880, h, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1E2D24';
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(title, 90, y + 44);

      ctx.font = '20px sans-serif';
      ctx.fillStyle = '#35483C';
      let lineY = y + 82;
      lines.forEach((txt) => {
        const words = txt.split(' ');
        let current = '';
        words.forEach((w) => {
          const test = current ? `${current} ${w}` : w;
          if (ctx.measureText(test).width > 810) {
            ctx.fillText(current, 90, lineY);
            lineY += 30;
            current = w;
          } else {
            current = test;
          }
        });
        if (current) {
          ctx.fillText(current, 90, lineY);
          lineY += 32;
        }
      });
    };

    drawCard(
      200,
      170,
      '1. Menu Sarapan',
      [
        `Pokok: ${m6.breakfast.pokok.join(', ') || '-'} | Lauk: ${m6.breakfast.lauk.join(', ') || '-'}`,
        `Sayur: ${m6.breakfast.sayur.join(', ') || '-'} | Buah: ${m6.breakfast.buah.join(', ') || '-'} | Air: ${m6.breakfast.air.join(', ') || '-'}`,
      ],
      '#FFFFFF'
    );

    drawCard(
      395,
      170,
      '2. Menu Makan Siang',
      [
        `Pokok: ${m6.lunch.pokok.join(', ') || '-'} | Lauk: ${m6.lunch.lauk.join(', ') || '-'}`,
        `Sayur: ${m6.lunch.sayur.join(', ') || '-'} | Buah: ${m6.lunch.buah.join(', ') || '-'} | Air: ${m6.lunch.air.join(', ') || '-'}`,
      ],
      '#FFFFFF'
    );

    drawCard(
      590,
      170,
      '3. Menu Makan Malam',
      [
        `Pokok: ${m6.dinner.pokok.join(', ') || '-'} | Lauk: ${m6.dinner.lauk.join(', ') || '-'}`,
        `Sayur: ${m6.dinner.sayur.join(', ') || '-'} | Buah: ${m6.dinner.buah.join(', ') || '-'} | Air: ${m6.dinner.air.join(', ') || '-'}`,
      ],
      '#FFFFFF'
    );

    drawCard(
      785,
      140,
      'Alasan Pemilihan Menu',
      [m6.menuReason || 'Menu dipilih berdasarkan prinsip gizi seimbang Isi Piringku dan pangan lokal.'],
      '#E9F3EC'
    );

    drawCard(
      945,
      130,
      'Kandungan Zat Gizi',
      [m6.menuNutrients || 'Karbohidrat, protein, lemak sehat, vitamin, mineral, dan air.'],
      '#FDF0C4'
    );

    drawCard(
      1095,
      135,
      'Manfaat bagi Kesehatan Tubuh',
      [m6.menuBenefits || 'Memberi energi, mendukung pertumbuhan, dan menjaga daya tahan tubuh.'],
      '#FDE4CF'
    );

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `Poster_Menu_Sehat_${(m6.studentOrGroup || 'Detektif').replace(/\s+/g, '_')}.png`;
    a.click();
  };

  return (
    <section id="proyek-menu" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
        <div>
          <p className="text-xs font-semibold text-[#3D7A55]">
            Proyek · Menu Sehat Detektif Gizi
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E2D24] mt-0.5">
            Rancang Menu Sehatmu!
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setViewPoster((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#C5DEC9] bg-[#E9F3EC] hover:bg-[#DCECE1] text-[#255238] text-sm font-bold cursor-pointer"
          >
            {viewPoster ? <Edit3 className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{viewPoster ? 'Edit Menu' : 'Lihat Hasil Karya'}</span>
          </button>
        </div>
      </div>

      {/* Petunjuk Pengerjaan */}
      {!viewPoster && (
        <div className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs sm:text-sm text-[#35483C] no-print">
          <div>1. Pilihlah makanan untuk sarapan, makan siang, dan makan malam.</div>
          <div>2. Perhatikan keberagaman jenis makanan & prinsip Isi Piringku.</div>
          <div>3. Gunakan bahan makanan lokal yang mudah ditemukan di sekitarmu.</div>
          <div>4. Jelaskan alasan pemilihan menu, zat gizi, dan manfaatnya.</div>
          <div>5. Simpan, lihat poster digital, unduh, atau cetak hasil karyamu.</div>
          <div>6. Unggah hasil karyamu pada galeri yang tersedia di bawah.</div>
        </div>
      )}

      {!viewPoster ? (
        <div className="space-y-6 no-print">
          {/* Nama Pembuat Karya */}
          <div className="space-y-1.5 max-w-md">
            <label htmlFor="m6-author" className="block font-semibold text-sm text-[#1E2D24]">
              Nama Peserta Didik atau Nama Kelompok
            </label>
            <input
              id="m6-author"
              type="text"
              value={m6.studentOrGroup}
              onChange={(e) =>
                updateState((prev) => ({
                  ...prev,
                  misi6: { ...prev.misi6, studentOrGroup: e.target.value },
                }))
              }
              placeholder="Contoh: Siti / Kelompok Apel Sehat"
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          {/* 3 Meal Tabs + Drop Support */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(['breakfast', 'lunch', 'dinner'] as MealPeriod[]).map((meal) => {
              const active = activeMeal === meal;
              const sel = m6[meal];
              const count =
                sel.pokok.length + sel.lauk.length + sel.sayur.length + sel.buah.length + sel.air.length;
              return (
                <button
                  key={meal}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const payload = e.dataTransfer.getData('application/json');
                    if (payload) {
                      try {
                        const parsed = JSON.parse(payload) as { group: FoodGroupKey; name: string };
                        toggleFoodInMeal(meal, parsed.group, parsed.name);
                        setActiveMeal(meal);
                      } catch {
                        // ignore
                      }
                    }
                  }}
                  onClick={() => setActiveMeal(meal)}
                  className={`text-left rounded-2xl border p-4 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                      : 'bg-[#FAF8F3] text-[#1E2D24] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-base">{MEAL_LABELS[meal]}</span>
                    <span className="text-xs font-bold tabular-nums opacity-90">{count} item</span>
                  </div>
                  <p className={`text-xs mt-1 truncate ${active ? 'text-[#DCECE1]' : 'text-[#4A5D50]'}`}>
                    {formatMealSummary(sel)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Food Selector for Active Meal */}
          <div className="rounded-2xl border border-[#C5DEC9] bg-[#FAF8F3] p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[#255238]">
                Pilih Makanan untuk {MEAL_LABELS[activeMeal]} (Klik atau seret ke tab waktu makan)
              </h3>
            </div>

            <div className="space-y-4">
              {GROUP_OPTIONS.map((grp) => {
                const customInGrp = m6.customFoods
                  .filter((cf) => cf.category === grp.key)
                  .map((cf) => ({ name: cf.name, emoji: '🍽️' }));
                const allItems = [...grp.items, ...customInGrp];
                const selectedList = m6[activeMeal][grp.key];

                return (
                  <div key={grp.key} className="space-y-2">
                    <p className="text-xs font-bold text-[#35483C]">{grp.title}</p>
                    <div className="flex flex-wrap gap-2">
                      {allItems.map((food) => {
                        const selected = selectedList.includes(food.name);
                        return (
                          <button
                            key={food.name}
                            type="button"
                            draggable
                            onDragStart={(e) =>
                              e.dataTransfer.setData(
                                'application/json',
                                JSON.stringify({ group: grp.key, name: food.name })
                              )
                            }
                            onClick={() => toggleFoodInMeal(activeMeal, grp.key, food.name)}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                                : `bg-white text-[#1E2D24] border-[#DCE6DC] hover:${grp.bg}`
                            }`}
                          >
                            <span aria-hidden="true">{food.emoji}</span>
                            <span>{food.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tambah makanan lain */}
            <form onSubmit={addCustomFood} className="pt-3 border-t border-[#DCE6DC] flex flex-wrap gap-2">
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Tambah makanan lokal lain (mis. Kangkung tumis)..."
                className="flex-1 min-w-[200px] rounded-xl border border-[#C5DEC9] bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
              <select
                value={customGroup}
                onChange={(e) => setCustomGroup(e.target.value as FoodGroupKey)}
                className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
              >
                <option value="pokok">Makanan Pokok</option>
                <option value="lauk">Lauk-Pauk</option>
                <option value="sayur">Sayuran</option>
                <option value="buah">Buah-Buahan</option>
                <option value="air">Air Putih</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white text-sm font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </form>
          </div>

          {/* Alasan, Kandungan Zat Gizi, Manfaat */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="m6-reason" className="block font-semibold text-sm text-[#1E2D24]">
                Alasan Pemilihan Menu
              </label>
              <textarea
                id="m6-reason"
                rows={3}
                value={m6.menuReason}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    misi6: { ...prev.misi6, menuReason: e.target.value },
                  }))
                }
                placeholder="Mengapa kamu memilih kombinasi makanan ini?"
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="m6-nutrients" className="block font-semibold text-sm text-[#1E2D24]">
                Kandungan Zat Gizi dalam Menu
              </label>
              <textarea
                id="m6-nutrients"
                rows={3}
                value={m6.menuNutrients}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    misi6: { ...prev.misi6, menuNutrients: e.target.value },
                  }))
                }
                placeholder="Karbohidrat, protein, lemak, vitamin, mineral, air..."
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="m6-benefits" className="block font-semibold text-sm text-[#1E2D24]">
                Manfaat Menu bagi Kesehatan Tubuh
              </label>
              <textarea
                id="m6-benefits"
                rows={3}
                value={m6.menuBenefits}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    misi6: { ...prev.misi6, menuBenefits: e.target.value },
                  }))
                }
                placeholder="Memberi energi belajar, melancarkan pencernaan..."
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSaveWork}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-sm sm:text-base cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan Karya & Lihat Poster Digital</span>
            </button>
          </div>
        </div>
      ) : (
        /* Poster Digital Preview */
        <div className="space-y-5">
          <div className="rounded-3xl border-2 border-[#3D7A55] bg-[#FAF8F3] overflow-hidden shadow-sm print-only-clean">
            <div className="bg-[#3D7A55] text-white p-6 text-center space-y-1">
              <p className="text-xs font-semibold text-[#FDF0C4]">
                Karya Detektif Isi Piringku · Misi Menjadi Generasi Sehat!
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                Menu Sehat Detektif Gizi
              </h3>
              <p className="text-sm font-semibold text-[#DCECE1]">
                Disusun oleh: {m6.studentOrGroup || 'Detektif Cilik'}
              </p>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(['breakfast', 'lunch', 'dinner'] as MealPeriod[]).map((meal) => {
                  const sel = m6[meal];
                  return (
                    <div key={meal} className="bg-white rounded-2xl border border-[#DCE6DC] p-4 space-y-2">
                      <h4 className="font-display text-lg font-bold text-[#255238]">
                        {MEAL_LABELS[meal]}
                      </h4>
                      <ul className="text-xs sm:text-sm text-[#35483C] space-y-1">
                        <li><strong>Pokok:</strong> {sel.pokok.join(', ') || '-'}</li>
                        <li><strong>Lauk-Pauk:</strong> {sel.lauk.join(', ') || '-'}</li>
                        <li><strong>Sayuran:</strong> {sel.sayur.join(', ') || '-'}</li>
                        <li><strong>Buah:</strong> {sel.buah.join(', ') || '-'}</li>
                        <li><strong>Minuman:</strong> {sel.air.join(', ') || '-'}</li>
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-[#E9F3EC] border border-[#C5DEC9] p-4">
                  <p className="text-xs font-bold text-[#255238]">Alasan Pemilihan Menu</p>
                  <p className="text-sm text-[#1E2D24] mt-1">
                    {m6.menuReason || 'Mengikuti prinsip gizi seimbang Isi Piringku dan pangan lokal.'}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FDF0C4] border border-[#EED88E] p-4">
                  <p className="text-xs font-bold text-[#6A5209]">Kandungan Zat Gizi</p>
                  <p className="text-sm text-[#1E2D24] mt-1">
                    {m6.menuNutrients || 'Karbohidrat, protein, lemak, vitamin, mineral, dan air.'}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FDE4CF] border border-[#F2C39A] p-4">
                  <p className="text-xs font-bold text-[#874312]">Manfaat bagi Kesehatan Tubuh</p>
                  <p className="text-sm text-[#1E2D24] mt-1">
                    {m6.menuBenefits || 'Memberi energi, membantu pertumbuhan, dan melancarkan pencernaan.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 no-print">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setViewPoster(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Menu</span>
              </button>
              <button
                type="button"
                onClick={handleSaveWork}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simpan Karya</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPoster}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white text-sm font-bold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Unduh Poster</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Poster</span>
              </button>
            </div>

            {(m6.posterSaved || savedBanner) && (
              <span className="text-xs font-semibold text-[#3D7A55]">
                Poster disimpan di galeri perangkat ini.
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

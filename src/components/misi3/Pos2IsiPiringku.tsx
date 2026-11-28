import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { PLATE_FOODS_DATA } from '../../data/curriculumData';
import { PlateCategory } from '../../types';

const QUADRANT_META: Record<
  PlateCategory,
  { title: string; ratio: string; desc: string; bg: string; border: string }
> = {
  pokok: {
    title: 'Makanan Pokok',
    ratio: '1/3 Bagian Piring',
    desc: 'Sumber karbohidrat untuk tenaga utama.',
    bg: 'bg-[#FDF0C4]/70',
    border: 'border-[#EED88E]',
  },
  lauk: {
    title: 'Lauk-Pauk',
    ratio: '1/6 Bagian Piring',
    desc: 'Sumber protein hewani dan nabati.',
    bg: 'bg-[#FDE4CF]/70',
    border: 'border-[#F2C39A]',
  },
  sayur: {
    title: 'Sayuran',
    ratio: '1/3 Bagian Piring',
    desc: 'Kaya vitamin, mineral, dan serat.',
    bg: 'bg-[#E9F3EC]',
    border: 'border-[#A7CEB4]',
  },
  buah: {
    title: 'Buah-Buahan',
    ratio: '1/6 Bagian Piring',
    desc: 'Vitamin, air, dan serat pelengkap.',
    bg: 'bg-[#FCE4EC]/70',
    border: 'border-[#F2BDCE]',
  },
};

export const Pos2IsiPiringku: React.FC = () => {
  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null);
  const [plateSlots, setPlateSlots] = useState<Record<PlateCategory, string[]>>({
    pokok: [],
    lauk: [],
    sayur: [],
    buah: [],
  });
  const [checkedResult, setCheckedResult] = useState<{
    valid: boolean;
    message: string;
    misplacedIds: string[];
  } | null>(null);

  const placedFoodIds = Object.values(plateSlots).flat();

  const placeFood = (foodId: string, category: PlateCategory) => {
    setCheckedResult(null);
    setPlateSlots((prev) => {
      const cleaned: Record<PlateCategory, string[]> = {
        pokok: prev.pokok.filter((id) => id !== foodId),
        lauk: prev.lauk.filter((id) => id !== foodId),
        sayur: prev.sayur.filter((id) => id !== foodId),
        buah: prev.buah.filter((id) => id !== foodId),
      };
      cleaned[category] = [...cleaned[category], foodId];
      return cleaned;
    });
    setSelectedFoodId(null);
  };

  const removeFoodFromPlate = (foodId: string) => {
    setCheckedResult(null);
    setPlateSlots((prev) => ({
      pokok: prev.pokok.filter((id) => id !== foodId),
      lauk: prev.lauk.filter((id) => id !== foodId),
      sayur: prev.sayur.filter((id) => id !== foodId),
      buah: prev.buah.filter((id) => id !== foodId),
    }));
  };

  const checkPlate = () => {
    const emptyCategories: string[] = [];
    const misplacedIds: string[] = [];

    (Object.keys(plateSlots) as PlateCategory[]).forEach((cat) => {
      if (plateSlots[cat].length === 0) {
        emptyCategories.push(QUADRANT_META[cat].title);
      }
      plateSlots[cat].forEach((fid) => {
        const food = PLATE_FOODS_DATA.find((f) => f.id === fid);
        if (food && food.category !== cat) {
          misplacedIds.push(fid);
        }
      });
    });

    if (emptyCategories.length === 0 && misplacedIds.length === 0) {
      setCheckedResult({
        valid: true,
        message:
          'Hebat! Piringmu sudah terisi lengkap dan semua makanan berada pada bagian Isi Piringku yang tepat!',
        misplacedIds: [],
      });
    } else if (misplacedIds.length > 0) {
      setCheckedResult({
        valid: false,
        message: `Ada ${misplacedIds.length} makanan yang belum sesuai kelompoknya (ditandai garis merah). Klik makanan tersebut untuk memindahkannya, ya!`,
        misplacedIds,
      });
    } else {
      setCheckedResult({
        valid: false,
        message: `Bagian berikut masih kosong: ${emptyCategories.join(', ')}. Tambahkan minimal 1 makanan di setiap bagian agar Isi Piringku seimbang!`,
        misplacedIds: [],
      });
    }
  };

  const resetPlate = () => {
    setPlateSlots({ pokok: [], lauk: [], sayur: [], buah: [] });
    setSelectedFoodId(null);
    setCheckedResult(null);
  };

  return (
    <div id="pos-2-isi-piringku" className="space-y-8">
      {/* Materi Pedoman Isi Piringku */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#3D7A55]">Pos 2 · Jelajahi Isi Piringku</p>
          <h3 className="font-display text-2xl font-bold text-[#1E2D24] mt-1">
            Pedoman Porsi Gizi Seimbang “Isi Piringku”
          </h3>
          <p className="text-sm sm:text-[15px] text-[#4A5D50] mt-1 leading-relaxed">
            Setengah bagian piring terdiri atas <strong>sayuran dan buah-buahan</strong>, sedangkan
            setengah bagian lainnya terdiri atas <strong>makanan pokok dan lauk-pauk</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* SVG Diagram Proporsi Isi Piringku */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg viewBox="0 0 280 280" className="w-64 h-64 sm:w-72 sm:h-72" role="img" aria-label="Diagram pembagian porsi Isi Piringku">
              <circle cx="140" cy="140" r="130" fill="#FAF8F3" stroke="#C5DEC9" strokeWidth="4" />
              {/* Left top 1/3 (120 deg): Makanan Pokok (from 150deg to 270deg) */}
              <path
                d="M140,140 L36.1,200 A120,120 0 0,1 140,20 Z"
                fill="#FDF0C4"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              {/* Left bottom 1/6 (60 deg): Lauk-Pauk (from 90deg to 150deg) */}
              <path
                d="M140,140 L140,260 A120,120 0 0,1 36.1,200 Z"
                fill="#FDE4CF"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              {/* Right top 1/3 (120 deg): Sayuran (from 270deg to 30deg) */}
              <path
                d="M140,140 L140,20 A120,120 0 0,1 243.9,200 Z"
                fill="#DCECE1"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              {/* Right bottom 1/6 (60 deg): Buah-Buahan (from 30deg to 90deg) */}
              <path
                d="M140,140 L243.9,200 A120,120 0 0,1 140,260 Z"
                fill="#FCE4EC"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              {/* Labels */}
              <text x="86" y="110" textAnchor="middle" className="fill-[#4C3A06] font-bold text-[12px]">
                Makanan Pokok
              </text>
              <text x="86" y="126" textAnchor="middle" className="fill-[#6A5209] font-semibold text-[11px]">
                1/3 Piring
              </text>

              <text x="98" y="210" textAnchor="middle" className="fill-[#874312] font-bold text-[12px]">
                Lauk-Pauk
              </text>
              <text x="98" y="226" textAnchor="middle" className="fill-[#874312] font-semibold text-[11px]">
                1/6 Piring
              </text>

              <text x="194" y="110" textAnchor="middle" className="fill-[#255238] font-bold text-[12px]">
                Sayuran
              </text>
              <text x="194" y="126" textAnchor="middle" className="fill-[#3D7A55] font-semibold text-[11px]">
                1/3 Piring
              </text>

              <text x="182" y="210" textAnchor="middle" className="fill-[#8C2B4D] font-bold text-[12px]">
                Buah
              </text>
              <text x="182" y="226" textAnchor="middle" className="fill-[#8C2B4D] font-semibold text-[11px]">
                1/6 Piring
              </text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Object.keys(QUADRANT_META) as PlateCategory[]).map((key) => {
                const m = QUADRANT_META[key];
                return (
                  <div key={key} className={`rounded-2xl border ${m.border} ${m.bg} p-4`}>
                    <p className="text-xs font-bold text-[#35483C]">{m.ratio}</p>
                    <h4 className="font-display text-lg font-bold text-[#1E2D24]">{m.title}</h4>
                    <p className="text-xs sm:text-sm text-[#35483C] mt-1">{m.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Anjuran Pendukung Isi Piringku */}
            <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#255238]">
                <span className="text-xl" aria-hidden="true">💧</span>
                <span>Minum air putih 8 gelas/hari</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#255238]">
                <span className="text-xl" aria-hidden="true">🧼</span>
                <span>Cuci tangan pakai sabun</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#255238]">
                <span className="text-xl" aria-hidden="true">🏃</span>
                <span>Aktivitas fisik 30 menit/hari</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulasi Interaktif: Susun Isi Piringmu */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1E2D24]">
              Simulasi: Susun Isi Piringmu
            </h3>
            <p className="text-sm text-[#4A5D50] mt-1">
              Seret kartu makanan ke bagian piring yang sesuai, atau klik makanan lalu klik bagian piringnya!
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={checkPlate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Periksa Piringku</span>
            </button>
            <button
              type="button"
              onClick={resetPlate}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-sm font-semibold text-[#35483C] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Coba Lagi</span>
            </button>
          </div>
        </div>

        {/* Food Picker Grid */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#4A5D50]">
            Daftar Bahan Makanan (17 bahan):
          </p>
          <div className="flex flex-wrap gap-2">
            {PLATE_FOODS_DATA.map((food) => {
              const isPlaced = placedFoodIds.includes(food.id);
              const isSelected = selectedFoodId === food.id;
              return (
                <button
                  key={food.id}
                  type="button"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', food.id)}
                  onClick={() => setSelectedFoodId(isSelected ? null : food.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FDF0C4] border-[#C79A21] ring-2 ring-[#E88D48]'
                      : isPlaced
                      ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#255238]'
                      : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1] text-[#1E2D24]'
                  }`}
                >
                  <span aria-hidden="true">{food.emoji}</span>
                  <span>{food.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Interactive Plate Quadrants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['pokok', 'sayur', 'lauk', 'buah'] as PlateCategory[]).map((cat) => {
            const meta = QUADRANT_META[cat];
            const items = plateSlots[cat];
            return (
              <div
                key={cat}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const fid = e.dataTransfer.getData('text/plain');
                  if (fid) placeFood(fid, cat);
                }}
                onClick={() => {
                  if (selectedFoodId) placeFood(selectedFoodId, cat);
                }}
                className={`rounded-2xl border-2 p-5 min-h-[150px] transition-all flex flex-col justify-between ${
                  selectedFoodId
                    ? `border-dashed border-[#E88D48] ${meta.bg} cursor-pointer`
                    : `border-solid ${meta.border} ${meta.bg}`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#1E2D24]">{meta.title}</h4>
                    <p className="text-xs font-semibold text-[#4A5D50]">{meta.ratio}</p>
                  </div>
                  <span className="text-xs font-bold text-[#35483C] tabular-nums">
                    {items.length} item
                  </span>
                </div>

                {items.length === 0 ? (
                  <p className="text-xs text-[#4A5D50] italic py-4">
                    {selectedFoodId
                      ? 'Klik kotak ini untuk meletakkan makanan terpilih'
                      : 'Belum ada makanan. Seret atau klik makanan lalu klik bagian ini.'}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2 pt-3">
                    {items.map((fid) => {
                      const food = PLATE_FOODS_DATA.find((f) => f.id === fid);
                      if (!food) return null;
                      const wrong = checkedResult?.misplacedIds.includes(fid);
                      return (
                        <button
                          key={fid}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFoodFromPlate(fid);
                          }}
                          title="Klik untuk menghapus dari bagian ini"
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-xs sm:text-sm font-semibold border cursor-pointer ${
                            wrong
                              ? 'border-[#C94A5A] ring-2 ring-[#F2BDCE] text-[#8C2B4D]'
                              : 'border-[#DCE6DC] text-[#1E2D24]'
                          }`}
                        >
                          <span aria-hidden="true">{food.emoji}</span>
                          <span>{food.name}</span>
                          <span className="text-[#6E8073] ml-1" aria-hidden="true">×</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Result Banner */}
        {checkedResult && (
          <div
            className={`rounded-2xl border p-4 flex items-start gap-3 ${
              checkedResult.valid
                ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                : 'bg-[#FDF0C4] border-[#EED88E] text-[#4C3A06]'
            }`}
          >
            {checkedResult.valid ? (
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <p className="text-sm sm:text-[15px] font-semibold">{checkedResult.message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

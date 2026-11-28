import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { DIGESTIVE_ORGANS } from '../../data/curriculumData';

const ORGAN_COORDS: Record<string, { x: number; y: number }> = {
  mulut: { x: 145, y: 66 },
  kerongkongan: { x: 150, y: 120 },
  lambung: { x: 168, y: 184 },
  'usus-halus': { x: 150, y: 256 },
  'usus-besar': { x: 112, y: 245 },
  rektum: { x: 150, y: 318 },
  anus: { x: 150, y: 346 },
};

const INITIAL_SHUFFLED_IDS = [
  'lambung',
  'mulut',
  'usus-besar',
  'kerongkongan',
  'anus',
  'usus-halus',
  'rektum',
];

export const Pos3Pencernaan: React.FC = () => {
  const [selectedOrganId, setSelectedOrganId] = useState<string>('mulut');

  // Simulation state
  const [simStep, setSimStep] = useState<number>(0); // 0..6
  const [simRunning, setSimRunning] = useState<boolean>(false);
  const [simStarted, setSimStarted] = useState<boolean>(false);

  // Ordering activity state
  const [orderList, setOrderList] = useState<string[]>(INITIAL_SHUFFLED_IDS);
  const [orderChecked, setOrderChecked] = useState<{ ok: boolean; msg: string } | null>(null);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!simRunning) return;
    const timer = window.setInterval(() => {
      setSimStep((prev) => {
        if (prev >= DIGESTIVE_ORGANS.length - 1) {
          setSimRunning(false);
          return prev;
        }
        const next = prev + 1;
        setSelectedOrganId(DIGESTIVE_ORGANS[next].id);
        return next;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [simRunning]);

  const startSim = () => {
    setSimStep(0);
    setSelectedOrganId(DIGESTIVE_ORGANS[0].id);
    setSimStarted(true);
    setSimRunning(true);
  };

  const pauseSim = () => setSimRunning(false);
  const resumeSim = () => {
    if (simStep >= DIGESTIVE_ORGANS.length - 1) {
      startSim();
    } else {
      setSimStarted(true);
      setSimRunning(true);
    }
  };
  const resetSim = () => {
    setSimRunning(false);
    setSimStarted(false);
    setSimStep(0);
    setSelectedOrganId('mulut');
  };

  const selectedOrgan =
    DIGESTIVE_ORGANS.find((o) => o.id === selectedOrganId) || DIGESTIVE_ORGANS[0];
  const simOrgan = DIGESTIVE_ORGANS[simStep];
  const bolusPos = ORGAN_COORDS[simOrgan.id];

  const moveItem = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= orderList.length) return;
    setOrderChecked(null);
    setOrderList((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, removed);
      return copy;
    });
  };

  const checkOrder = () => {
    const correctIds = DIGESTIVE_ORGANS.map((o) => o.id);
    const isExact = orderList.every((id, idx) => id === correctIds[idx]);
    if (isExact) {
      setOrderChecked({
        ok: true,
        msg: 'Sempurna! Urutan perjalanan makanan yang tepat adalah Mulut → Kerongkongan → Lambung → Usus Halus → Usus Besar → Rektum → Anus.',
      });
    } else {
      const rightCount = orderList.filter((id, idx) => id === correctIds[idx]).length;
      setOrderChecked({
        ok: false,
        msg: `Sudah ada ${rightCount} dari 7 organ di posisi yang tepat. Coba periksa kembali alur dari atas (Mulut) hingga bawah (Anus)!`,
      });
    }
  };

  const resetOrder = () => {
    setOrderList(INITIAL_SHUFFLED_IDS);
    setOrderChecked(null);
  };

  return (
    <div id="pos-3-pencernaan" className="space-y-8">
      {/* Materi & Simulasi Sistem Pencernaan */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#3D7A55]">
              Pos 3 · Petualangan Makanan di Dalam Tubuh
            </p>
            <h3 className="font-display text-2xl font-bold text-[#1E2D24] mt-1">
              Sistem Pencernaan Manusia & Simulasi Perjalanan Makanan
            </h3>
            <p className="text-sm text-[#4A5D50] mt-1">
              Klik organ pada gambar atau gunakan tombol simulasi untuk mengikuti perjalanan makanan!
            </p>
          </div>
        </div>

        {/* Simulasi Controls */}
        <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#3D7A55]">
              Simulasi: Ikuti Perjalanan Makanan
            </p>
            <p className="font-display text-base sm:text-lg font-bold text-[#1E2D24]">
              {simStarted
                ? `Tahap ${simStep + 1}/7: ${simOrgan.name} — ${simOrgan.shortRole}`
                : 'Tekan tombol Mulai untuk mengamati perjalanan makanan dari mulut hingga anus'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!simStarted && (
              <button
                type="button"
                onClick={startSim}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Mulai</span>
              </button>
            )}
            {simStarted && simRunning && (
              <button
                type="button"
                onClick={pauseSim}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white text-sm font-bold cursor-pointer"
              >
                <Pause className="w-4 h-4" />
                <span>Jeda</span>
              </button>
            )}
            {simStarted && !simRunning && (
              <button
                type="button"
                onClick={resumeSim}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Lanjutkan</span>
              </button>
            )}
            <button
              type="button"
              onClick={resetSim}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#C5DEC9] bg-white hover:bg-[#FAF8F3] text-sm font-semibold text-[#35483C] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        {/* Two-Zone Interactive Diagram + Organ Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive SVG Body + Digestive Tract */}
          <div className="lg:col-span-5 bg-[#FAF8F3] rounded-2xl border border-[#DCE6DC] p-4 flex flex-col items-center">
            <svg
              viewBox="0 0 300 375"
              className="w-full max-w-[300px] h-auto"
              role="img"
              aria-label="Diagram interaktif sistem pencernaan manusia"
            >
              {/* Soft silhouette of upper body & head */}
              <circle cx="150" cy="56" r="38" fill="#FDE4CF" stroke="#D7B293" strokeWidth="2.5" />
              <path
                d="M136 92 L136 105 L84 122 C74 126, 70 138, 72 150 L82 325 C84 345, 100 360, 122 360 L178 360 C200 360, 216 345, 218 325 L228 150 C230 138, 226 126, 216 122 L164 105 L164 92 Z"
                fill="#FDE4CF"
                stroke="#D7B293"
                strokeWidth="2.5"
              />

              {/* 1. Mulut */}
              <g
                onClick={() => setSelectedOrganId('mulut')}
                className="cursor-pointer"
              >
                <ellipse
                  cx="145"
                  cy="66"
                  rx="14"
                  ry="8"
                  fill={selectedOrganId === 'mulut' ? '#E88D48' : '#F4A978'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'mulut' ? '3' : '2'}
                />
              </g>

              {/* 2. Kerongkongan */}
              <g
                onClick={() => setSelectedOrganId('kerongkongan')}
                className="cursor-pointer"
              >
                <rect
                  x="144"
                  y="76"
                  width="12"
                  height="78"
                  rx="5"
                  fill={selectedOrganId === 'kerongkongan' ? '#D99B26' : '#F3CF7A'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'kerongkongan' ? '3' : '2'}
                />
              </g>

              {/* 3. Lambung */}
              <g
                onClick={() => setSelectedOrganId('lambung')}
                className="cursor-pointer"
              >
                <path
                  d="M150 152 C176 150, 194 168, 188 192 C182 212, 148 214, 138 196 C132 184, 144 166, 150 152 Z"
                  fill={selectedOrganId === 'lambung' ? '#C95B7A' : '#EA9EB4'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'lambung' ? '3' : '2'}
                />
              </g>

              {/* 5. Usus Besar (drawn around small intestine) */}
              <g
                onClick={() => setSelectedOrganId('usus-besar')}
                className="cursor-pointer"
              >
                <path
                  d="M114 295 L110 226 C110 214, 120 208, 132 208 L172 208 C184 208, 194 214, 194 226 L190 296 C190 304, 178 308, 168 308 L156 308"
                  fill="none"
                  stroke={selectedOrganId === 'usus-besar' ? '#6F52A8' : '#A894D1'}
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M114 295 L110 226 C110 214, 120 208, 132 208 L172 208 C184 208, 194 214, 194 226 L190 296 C190 304, 178 308, 168 308 L156 308"
                  fill="none"
                  stroke="#2D4A38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* 4. Usus Halus */}
              <g
                onClick={() => setSelectedOrganId('usus-halus')}
                className="cursor-pointer"
              >
                <rect
                  x="124"
                  y="224"
                  width="52"
                  height="64"
                  rx="14"
                  fill={selectedOrganId === 'usus-halus' ? '#3D7A55' : '#8CC3A0'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'usus-halus' ? '3' : '2'}
                />
                <path
                  d="M132 238 Q150 230 168 238 Q150 248 132 254 Q150 264 168 270 Q150 278 134 282"
                  fill="none"
                  stroke="#255238"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>

              {/* 6. Rektum */}
              <g
                onClick={() => setSelectedOrganId('rektum')}
                className="cursor-pointer"
              >
                <rect
                  x="142"
                  y="304"
                  width="16"
                  height="28"
                  rx="6"
                  fill={selectedOrganId === 'rektum' ? '#4F778E' : '#8EB5CA'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'rektum' ? '3' : '2'}
                />
              </g>

              {/* 7. Anus */}
              <g
                onClick={() => setSelectedOrganId('anus')}
                className="cursor-pointer"
              >
                <circle
                  cx="150"
                  cy="346"
                  r="9"
                  fill={selectedOrganId === 'anus' ? '#5B6B60' : '#A6B5AA'}
                  stroke="#2D4A38"
                  strokeWidth={selectedOrganId === 'anus' ? '3' : '2'}
                />
              </g>

              {/* Animated Food Bolus */}
              {simStarted && (
                <g
                  style={{
                    transform: `translate(${bolusPos.x}px, ${bolusPos.y}px)`,
                    transition: 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <circle cx="0" cy="0" r="10" fill="#F6D878" stroke="#874312" strokeWidth="2.5" />
                  <circle cx="-2" cy="-2" r="3" fill="#FFFFFF" opacity="0.8" />
                </g>
              )}
            </svg>
            <p className="text-xs text-[#4A5D50] mt-2 text-center">
              Klik langsung bagian organ pada gambar atau pilih tombol di samping.
            </p>
          </div>

          {/* Organ Selector & Explanation Card */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-2">
              {DIGESTIVE_ORGANS.map((organ) => {
                const active = organ.id === selectedOrganId;
                return (
                  <button
                    key={organ.id}
                    type="button"
                    onClick={() => {
                      setSelectedOrganId(organ.id);
                      if (simStarted) {
                        setSimRunning(false);
                        setSimStep(organ.order - 1);
                      }
                    }}
                    className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#3D7A55] text-white border-[#3D7A55]'
                        : 'bg-[#FAF8F3] text-[#35483C] border-[#DCE6DC] hover:bg-[#E9F3EC]'
                    }`}
                  >
                    {organ.order}. {organ.name}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#FAF8F3] border border-[#C5DEC9] p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#3D7A55]">
                  Organ Pencernaan ke-{selectedOrgan.order}
                </span>
                <span className="text-xs font-semibold text-[#4A5D50]">{selectedOrgan.shortRole}</span>
              </div>
              <h4 className="font-display text-2xl font-bold text-[#1E2D24]">
                {selectedOrgan.name}
              </h4>
              <div className="bg-white rounded-xl border border-[#DCE6DC] p-4 space-y-2">
                <p className="text-[15px] text-[#1E2D24] leading-relaxed">
                  <strong>Fungsi:</strong> {selectedOrgan.functionText}
                </p>
                <p className="text-sm text-[#425849] leading-relaxed">
                  <strong>Proses yang terjadi:</strong> {selectedOrgan.processText}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FDF0C4]/70 border border-[#EED88E] p-4 text-sm text-[#4C3A06] font-medium leading-relaxed">
              <strong>Pesan Kunci:</strong> Makanan dicerna menjadi zat yang lebih sederhana
              sehingga zat gizi dapat diserap di usus halus dan dimanfaatkan oleh seluruh tubuh!
            </div>
          </div>
        </div>
      </div>

      {/* Aktivitas Interaktif: Urutkan Organ Pencernaan */}
      <div id="urutkan-organ" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1E2D24]">
              Aktivitas: Urutkan Organ Pencernaan
            </h3>
            <p className="text-sm text-[#4A5D50] mt-1">
              Susunlah urutan organ perjalanan makanan dari awal (1) hingga akhir (7). Kamu bisa
              menyeret kartu atau menekan tombol panah naik/turun!
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={checkOrder}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Periksa Urutan</span>
            </button>
            <button
              type="button"
              onClick={resetOrder}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-sm font-semibold text-[#35483C] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Acak Ulang</span>
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {orderList.map((organId, idx) => {
            const organ = DIGESTIVE_ORGANS.find((o) => o.id === organId);
            if (!organ) return null;
            return (
              <div
                key={organId}
                draggable
                onDragStart={() => setDraggedIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedIdx !== null && draggedIdx !== idx) {
                    moveItem(draggedIdx, idx);
                  }
                  setDraggedIdx(null);
                }}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#DCE6DC] bg-[#FAF8F3] px-4 py-3 cursor-grab active:cursor-grabbing"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-white border border-[#C5DEC9] text-[#255238] font-display font-bold text-sm flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold text-base text-[#1E2D24]">{organ.name}</p>
                    <p className="text-xs text-[#4A5D50]">{organ.shortRole}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, idx - 1)}
                    aria-label={`Naikkan ${organ.name}`}
                    className="w-9 h-9 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#E9F3EC] disabled:opacity-40 flex items-center justify-center text-[#1E2D24] cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === orderList.length - 1}
                    onClick={() => moveItem(idx, idx + 1)}
                    aria-label={`Turunkan ${organ.name}`}
                    className="w-9 h-9 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#E9F3EC] disabled:opacity-40 flex items-center justify-center text-[#1E2D24] cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {orderChecked && (
          <div
            className={`rounded-2xl border p-4 flex items-start gap-3 ${
              orderChecked.ok
                ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                : 'bg-[#FDF0C4] border-[#EED88E] text-[#4C3A06]'
            }`}
          >
            {orderChecked.ok ? (
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <p className="text-sm sm:text-[15px] font-semibold">{orderChecked.msg}</p>
          </div>
        )}
      </div>
    </div>
  );
};

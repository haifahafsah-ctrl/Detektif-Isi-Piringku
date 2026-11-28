import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { NUTRIENTS_DATA } from '../../data/curriculumData';
import { NutrientId } from '../../types';

interface MatchFoodCard {
  id: string;
  label: string;
  emoji: string;
  targetNutrient: NutrientId;
  explanation: string;
}

const MATCH_FOODS: MatchFoodCard[] = [
  {
    id: 'f-nasi',
    label: 'Nasi & Jagung',
    emoji: '🍚',
    targetNutrient: 'karbohidrat',
    explanation: 'Nasi dan jagung kaya karbohidrat sebagai sumber energi utama tubuh.',
  },
  {
    id: 'f-ikan',
    label: 'Ikan & Telur',
    emoji: '🐟',
    targetNutrient: 'protein',
    explanation: 'Ikan dan telur kaya protein untuk pertumbuhan dan perbaikan jaringan tubuh.',
  },
  {
    id: 'f-alpukat',
    label: 'Alpukat & Kacang',
    emoji: '🥑',
    targetNutrient: 'lemak',
    explanation: 'Alpukat dan kacang mengandung lemak sehat sebagai cadangan energi dan pelarut vitamin.',
  },
  {
    id: 'f-jeruk',
    label: 'Jeruk & Wortel',
    emoji: '🍊',
    targetNutrient: 'vitamin',
    explanation: 'Jeruk dan wortel kaya vitamin yang membantu menjaga daya tahan dan kesehatan tubuh.',
  },
  {
    id: 'f-susu',
    label: 'Susu & Bayam',
    emoji: '🥛',
    targetNutrient: 'mineral',
    explanation: 'Susu dan sayuran hijau mengandung mineral penting untuk tulang dan pembentukan darah.',
  },
  {
    id: 'f-air',
    label: 'Air Putih',
    emoji: '💧',
    targetNutrient: 'air',
    explanation: 'Air putih memenuhi cairan tubuh, mengangkut zat gizi, dan menjaga suhu tubuh.',
  },
];

export const Pos1ZatGizi: React.FC = () => {
  const [activeNutrient, setActiveNutrient] = useState<NutrientId>('karbohidrat');
  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null);
  const [matchedMap, setMatchedMap] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const selectedInfo = NUTRIENTS_DATA.find((n) => n.id === activeNutrient) || NUTRIENTS_DATA[0];

  const handlePair = (foodId: string, nutrientId: NutrientId) => {
    const food = MATCH_FOODS.find((f) => f.id === foodId);
    if (!food) return;

    if (food.targetNutrient === nutrientId) {
      setMatchedMap((prev) => ({ ...prev, [nutrientId]: foodId }));
      setSelectedFoodId(null);
      setFeedback({ ok: true, text: `Tepat! ${food.explanation}` });
    } else {
      setFeedback({
        ok: false,
        text: `Belum tepat untuk ${food.label}. Coba ingat kembali fungsi utama zat gizinya, ya!`,
      });
    }
  };

  const resetGame = () => {
    setMatchedMap({});
    setSelectedFoodId(null);
    setFeedback(null);
  };

  const pairedFoodIds = Object.values(matchedMap);
  const totalMatched = pairedFoodIds.length;

  return (
    <div id="pos-1-zat-gizi" className="space-y-8">
      {/* Materi Interaktif 6 Zat Gizi */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#3D7A55]">Pos 1 · Selidiki Kandungan Zat Gizi</p>
          <h3 className="font-display text-2xl font-bold text-[#1E2D24] mt-1">
            Enam Jenis Zat Gizi dan Manfaatnya
          </h3>
          <p className="text-sm text-[#4A5D50] mt-1">
            Klik setiap kartu zat gizi di bawah ini untuk menyelidiki fungsi dan contoh makanannya.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {NUTRIENTS_DATA.map((item) => {
            const active = item.id === activeNutrient;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNutrient(item.id)}
                className={`rounded-2xl border p-4 text-center transition-all cursor-pointer flex flex-col items-center gap-2 ${
                  active
                    ? `${item.colorBg} ${item.borderColor} ring-2 ring-[#3D7A55]`
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">{item.sampleEmoji}</span>
                <span className="font-display font-bold text-sm text-[#1E2D24]">{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Kartu Penjelasan Zat Gizi Terpilih */}
        <div className={`rounded-2xl border ${selectedInfo.borderColor} ${selectedInfo.colorBg} p-5 sm:p-6`}>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-[#DCE6DC] flex items-center justify-center text-4xl shrink-0">
              <span aria-hidden="true">{selectedInfo.sampleEmoji}</span>
            </div>
            <div className="space-y-1.5">
              <h4 className={`font-display text-xl font-bold ${selectedInfo.colorText}`}>
                {selectedInfo.name}
              </h4>
              <p className="text-[15px] text-[#1E2D24] leading-relaxed">
                <strong>Manfaat:</strong> {selectedInfo.functionText}
              </p>
              <p className="text-sm text-[#35483C]">
                <strong>Contoh makanan:</strong> {selectedInfo.examples}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 text-sm text-[#255238] font-medium">
          Catatan Detektif: Satu jenis makanan dapat mengandung <strong>lebih dari satu zat gizi</strong>.
          Misalnya, tempe mengandung protein sekaligus mineral, dan susu mengandung protein, lemak, serta mineral.
        </div>
      </div>

      {/* Game Edukatif: Pasangkan Makanan dan Zat Gizinya */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1E2D24]">
              Game: Pasangkan Makanan dan Zat Gizinya
            </h3>
            <p className="text-sm text-[#4A5D50] mt-1">
              Seret kartu makanan ke kotak zat gizi yang tepat, atau klik makanan lalu klik kotak zat gizinya!
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-[#3D7A55] tabular-nums">
              {totalMatched}/6 Terpasang
            </span>
            <button
              type="button"
              onClick={resetGame}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Permainan</span>
            </button>
          </div>
        </div>

        {/* Food Palette */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MATCH_FOODS.map((food) => {
            const isMatched = pairedFoodIds.includes(food.id);
            const isSelected = selectedFoodId === food.id;
            return (
              <button
                key={food.id}
                type="button"
                disabled={isMatched}
                draggable={!isMatched}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', food.id)}
                onClick={() => setSelectedFoodId(isSelected ? null : food.id)}
                className={`rounded-2xl border p-3.5 text-center transition-all flex flex-col items-center gap-1.5 ${
                  isMatched
                    ? 'bg-[#E9F3EC] border-[#A7CEB4] opacity-55 cursor-default'
                    : isSelected
                    ? 'bg-[#FDF0C4] border-[#C79A21] ring-2 ring-[#E88D48] cursor-pointer'
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1] cursor-grab active:cursor-grabbing'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">{food.emoji}</span>
                <span className="text-xs sm:text-sm font-bold text-[#1E2D24]">{food.label}</span>
                {isMatched && <span className="text-[11px] font-semibold text-[#255238]">Terpasang</span>}
              </button>
            );
          })}
        </div>

        {/* Nutrient Drop Zones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NUTRIENTS_DATA.map((nutrient) => {
            const matchedFoodId = matchedMap[nutrient.id];
            const matchedFood = MATCH_FOODS.find((f) => f.id === matchedFoodId);

            return (
              <button
                key={nutrient.id}
                type="button"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const droppedId = e.dataTransfer.getData('text/plain');
                  if (droppedId) handlePair(droppedId, nutrient.id);
                }}
                onClick={() => {
                  if (selectedFoodId && !matchedFood) {
                    handlePair(selectedFoodId, nutrient.id);
                  }
                }}
                className={`text-left rounded-2xl border-2 border-dashed p-4 transition-all min-h-[104px] flex flex-col justify-between ${
                  matchedFood
                    ? 'border-solid border-[#3D7A55] bg-[#E9F3EC]'
                    : selectedFoodId
                    ? 'border-[#E88D48] bg-[#FFFDF7] hover:bg-[#FDF0C4]/50 cursor-pointer'
                    : 'border-[#C5DEC9] bg-[#FAF8F3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base text-[#1E2D24]">
                    {nutrient.name}
                  </span>
                  {matchedFood && <CheckCircle2 className="w-5 h-5 text-[#3D7A55]" />}
                </div>
                {matchedFood ? (
                  <div className="mt-2 inline-flex items-center gap-2 bg-white rounded-xl px-3 py-1.5 border border-[#C5DEC9] text-sm font-semibold text-[#1E2D24]">
                    <span aria-hidden="true">{matchedFood.emoji}</span>
                    <span>{matchedFood.label}</span>
                  </div>
                ) : (
                  <p className="text-xs text-[#4A5D50] mt-2">
                    {selectedFoodId
                      ? 'Klik di sini untuk memasangkan'
                      : 'Seret atau pilih makanan yang sesuai'}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback Box */}
        {feedback && (
          <div
            className={`rounded-2xl border p-4 flex items-start gap-3 ${
              feedback.ok
                ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                : 'bg-[#FCE4EC] border-[#F2BDCE] text-[#7D2443]'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
            )}
            <p className="text-sm font-semibold">{feedback.text}</p>
          </div>
        )}

        {totalMatched === MATCH_FOODS.length && (
          <div className="rounded-2xl bg-[#FDF0C4] border border-[#EED88E] p-4 flex items-center gap-3 text-[#4C3A06]">
            <Sparkles className="w-5 h-5 shrink-0" />
            <p className="font-display font-bold text-base">
              Luar biasa! Kamu berhasil memasangkan keenam makanan dengan sumber zat gizi utamanya!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

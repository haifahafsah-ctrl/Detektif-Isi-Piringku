import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { HABIT_SORT_ITEMS } from '../../data/curriculumData';

const HEALTHY_HABITS_LIST = [
  'Mengonsumsi makanan yang beragam dan bergizi seimbang.',
  'Minum air putih yang cukup (6–8 gelas sehari).',
  'Mencuci tangan dengan sabun sebelum makan.',
  'Membatasi konsumsi gula, garam, dan lemak secara berlebihan.',
  'Melakukan aktivitas fisik atau olahraga secara teratur.',
  'Tidur dan beristirahat dengan cukup setiap malam.',
];

export const Pos4KebiasaanSehat: React.FC = () => {
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [sortedMap, setSortedMap] = useState<Record<string, 'terapkan' | 'perbaiki'>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSort = (habitId: string, bucket: 'terapkan' | 'perbaiki') => {
    const habit = HABIT_SORT_ITEMS.find((h) => h.id === habitId);
    if (!habit) return;

    if (habit.category === bucket) {
      setSortedMap((prev) => ({ ...prev, [habitId]: bucket }));
      setSelectedHabitId(null);
      setFeedback({ ok: true, text: habit.feedback });
    } else {
      setFeedback({
        ok: false,
        text: `Coba pikirkan kembali: apakah "${habit.title}" menyehatkan tubuh atau justru perlu diperbaiki?`,
      });
    }
  };

  const resetSort = () => {
    setSortedMap({});
    setSelectedHabitId(null);
    setFeedback(null);
  };

  const sortedCount = Object.keys(sortedMap).length;

  return (
    <div id="pos-4-kebiasaan" className="space-y-8">
      {/* Materi Kebiasaan Hidup Sehat */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#3D7A55]">
            Pos 4 · Selidiki Kebiasaan Hidup Sehat
          </p>
          <h3 className="font-display text-2xl font-bold text-[#1E2D24] mt-1">
            Kebiasaan yang Mendukung Kesehatan Tubuh
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {HEALTHY_HABITS_LIST.map((text, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-lg bg-white text-[#255238] border border-[#C5DEC9] font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <p className="text-sm sm:text-[15px] text-[#1E2D24] font-medium leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Game: Pilah Kebiasaan */}
      <div className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1E2D24]">
              Game: Pilah Kebiasaan
            </h3>
            <p className="text-sm text-[#4A5D50] mt-1">
              Seret kartu kebiasaan ke kategori yang tepat, atau klik kartu lalu klik kotaknya!
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-[#3D7A55] tabular-nums">
              {sortedCount}/{HABIT_SORT_ITEMS.length} Terpilah
            </span>
            <button
              type="button"
              onClick={resetSort}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#F1F6F1] text-xs font-semibold text-[#35483C] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi</span>
            </button>
          </div>
        </div>

        {/* Unsorted Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {HABIT_SORT_ITEMS.filter((h) => !sortedMap[h.id]).map((habit) => {
            const selected = selectedHabitId === habit.id;
            return (
              <button
                key={habit.id}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', habit.id)}
                onClick={() => setSelectedHabitId(selected ? null : habit.id)}
                className={`text-left rounded-2xl border p-4 transition-all flex items-start gap-3 cursor-pointer ${
                  selected
                    ? 'bg-[#FDF0C4] border-[#C79A21] ring-2 ring-[#E88D48]'
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                }`}
              >
                <span className="text-3xl shrink-0" aria-hidden="true">{habit.emoji}</span>
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-[#1E2D24]">
                    {habit.title}
                  </h4>
                  <p className="text-xs text-[#4A5D50] mt-0.5">{habit.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Two Buckets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bucket 1: Perlu Diterapkan */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const hid = e.dataTransfer.getData('text/plain');
              if (hid) handleSort(hid, 'terapkan');
            }}
            onClick={() => {
              if (selectedHabitId) handleSort(selectedHabitId, 'terapkan');
            }}
            className={`rounded-2xl border-2 p-5 min-h-[170px] transition-all space-y-3 ${
              selectedHabitId
                ? 'border-dashed border-[#3D7A55] bg-[#E9F3EC] cursor-pointer'
                : 'border-solid border-[#A7CEB4] bg-[#E9F3EC]/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-bold text-[#255238]">
                Kebiasaan yang Perlu Diterapkan
              </h4>
              <CheckCircle2 className="w-5 h-5 text-[#3D7A55]" />
            </div>
            <div className="space-y-2">
              {HABIT_SORT_ITEMS.filter((h) => sortedMap[h.id] === 'terapkan').map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-xl border border-[#C5DEC9] px-3 py-2 text-sm font-semibold text-[#1E2D24] flex items-center gap-2"
                >
                  <span aria-hidden="true">{h.emoji}</span>
                  <span>{h.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bucket 2: Perlu Diperbaiki */}
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const hid = e.dataTransfer.getData('text/plain');
              if (hid) handleSort(hid, 'perbaiki');
            }}
            onClick={() => {
              if (selectedHabitId) handleSort(selectedHabitId, 'perbaiki');
            }}
            className={`rounded-2xl border-2 p-5 min-h-[170px] transition-all space-y-3 ${
              selectedHabitId
                ? 'border-dashed border-[#E88D48] bg-[#FDE4CF] cursor-pointer'
                : 'border-solid border-[#F2C39A] bg-[#FDE4CF]/70'
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-bold text-[#874312]">
                Kebiasaan yang Perlu Diperbaiki
              </h4>
              <XCircle className="w-5 h-5 text-[#C76C24]" />
            </div>
            <div className="space-y-2">
              {HABIT_SORT_ITEMS.filter((h) => sortedMap[h.id] === 'perbaiki').map((h) => (
                <div
                  key={h.id}
                  className="bg-white rounded-xl border border-[#F2C39A] px-3 py-2 text-sm font-semibold text-[#1E2D24] flex items-center gap-2"
                >
                  <span aria-hidden="true">{h.emoji}</span>
                  <span>{h.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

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

        {sortedCount === HABIT_SORT_ITEMS.length && (
          <div className="rounded-2xl bg-[#FDF0C4] border border-[#EED88E] p-4 flex items-center gap-3 text-[#4C3A06]">
            <Sparkles className="w-5 h-5 shrink-0" />
            <p className="font-display font-bold text-base">
              Hebat! Kamu sudah bisa membedakan kebiasaan sehat yang perlu diterapkan dan kebiasaan
              yang harus diperbaiki!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

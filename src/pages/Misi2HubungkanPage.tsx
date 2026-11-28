import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MapPin, ShoppingBag } from 'lucide-react';
import { useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { BEKAL_CHOICES, DAILY_HABIT_CARDS, LOCAL_FOODS_DATA } from '../data/curriculumData';

export const Misi2HubungkanPage: React.FC = () => {
  const { state, updateState, markMissionComplete, navigateTo } = useLearning();
  const [selectedFoodId, setSelectedFoodId] = useState<string>(LOCAL_FOODS_DATA[0].id);
  const [saveNotice, setSaveNotice] = useState(false);

  const { selectedHabits, bekalItems, bekalReason, q1, q2, q3, saved } = state.misi2;

  const toggleHabit = (id: string) => {
    updateState((prev) => {
      const exists = prev.misi2.selectedHabits.includes(id);
      return {
        ...prev,
        misi2: {
          ...prev.misi2,
          selectedHabits: exists
            ? prev.misi2.selectedHabits.filter((item) => item !== id)
            : [...prev.misi2.selectedHabits, id],
        },
      };
    });
  };

  const toggleBekal = (id: string) => {
    updateState((prev) => {
      const exists = prev.misi2.bekalItems.includes(id);
      return {
        ...prev,
        misi2: {
          ...prev.misi2,
          bekalItems: exists
            ? prev.misi2.bekalItems.filter((item) => item !== id)
            : [...prev.misi2.bekalItems, id],
        },
      };
    });
  };

  const selectedLocalFood =
    LOCAL_FOODS_DATA.find((f) => f.id === selectedFoodId) || LOCAL_FOODS_DATA[0];

  const chosenBekalObjects = BEKAL_CHOICES.filter((b) => bekalItems.includes(b.id));
  const healthyCount = chosenBekalObjects.filter((b) => b.healthy).length;
  const lessHealthyCount = chosenBekalObjects.filter((b) => !b.healthy).length;

  const handleSave = () => {
    updateState((prev) => ({
      ...prev,
      misi2: { ...prev.misi2, saved: true },
    }));
    markMissionComplete('h');
    setSaveNotice(true);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Misi 2 · Tahap H (Hubungkan)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Hubungkan dengan Hidupku
        </h1>
      </div>

      <NaraGuide
        pose="explaining"
        message="Setiap hari kita mengonsumsi berbagai jenis makanan. Sekarang, yuk, hubungkan hasil penyelidikanmu dengan kebiasaan makan di rumah, sekolah, dan lingkungan sekitarmu!"
      />

      {/* 1. Hubungan dengan Kehidupan Sehari-hari: Apa Kebiasaanku? */}
      <section id="apa-kebiasaanku" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
            Aktivitas: Apa Kebiasaanku?
          </h2>
          <p className="text-sm text-[#4A5D50] mt-1">
            Pilih kartu aktivitas di bawah ini yang paling sering kamu lakukan setiap hari!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DAILY_HABIT_CARDS.map((card) => {
            const active = selectedHabits.includes(card.id);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleHabit(card.id)}
                aria-pressed={active}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                  active
                    ? 'bg-[#E9F3EC] border-[#3D7A55] ring-1 ring-[#3D7A55]'
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                }`}
              >
                <span className="text-3xl shrink-0" aria-hidden="true">{card.emoji}</span>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-[#1E2D24]">{card.label}</h3>
                    {active && <CheckCircle2 className="w-5 h-5 text-[#3D7A55] shrink-0" />}
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A5D50] leading-relaxed">{card.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-sm font-medium text-[#255238]">
          Kamu memilih <strong>{selectedHabits.length}</strong> kebiasaan sehari-hari.
        </p>
      </section>

      {/* 2. Hubungan dengan Budaya Lokal: Selidiki Makanan di Sekitarku */}
      <section id="makanan-lokal" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Selidiki Makanan di Sekitarku
            </h2>
            <p className="text-sm text-[#4A5D50] mt-1">
              Klik kartu makanan lokal Nusantara & Jawa Barat berikut untuk menyelidiki kandungan zat
              gizi dan manfaatnya!
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6A5209]">
            <MapPin className="w-4 h-4" />
            Pangan Lokal Sekitar Kita
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {LOCAL_FOODS_DATA.map((food) => {
            const isSelected = food.id === selectedLocalFood.id;
            return (
              <button
                key={food.id}
                type="button"
                onClick={() => setSelectedFoodId(food.id)}
                className={`rounded-2xl border p-3.5 text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                  isSelected
                    ? 'bg-[#FDF0C4] border-[#C79A21] ring-2 ring-[#EED88E]'
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">{food.emoji}</span>
                <span className="font-display font-bold text-sm text-[#1E2D24]">{food.name}</span>
              </button>
            );
          })}
        </div>

        {/* Detail Makanan Lokal Terpilih */}
        <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-3 flex flex-col items-center justify-center bg-white rounded-2xl border border-[#DCE6DC] p-5 text-center">
            <span className="text-5xl mb-2" aria-hidden="true">{selectedLocalFood.emoji}</span>
            <h3 className="font-display text-xl font-bold text-[#1E2D24]">
              {selectedLocalFood.name}
            </h3>
            <p className="text-xs font-semibold text-[#3D7A55] mt-1">{selectedLocalFood.group}</p>
          </div>
          <div className="md:col-span-9 space-y-3">
            <div className="bg-white rounded-xl border border-[#DCE6DC] p-4">
              <p className="text-xs font-semibold text-[#4A5D50]">Contoh Kandungan Zat Gizi</p>
              <p className="text-base font-semibold text-[#1E2D24] mt-0.5">
                {selectedLocalFood.nutrients}
              </p>
            </div>
            <div className="bg-white rounded-xl border border-[#DCE6DC] p-4">
              <p className="text-xs font-semibold text-[#4A5D50]">Manfaat bagi Tubuh</p>
              <p className="text-[15px] text-[#1E2D24] mt-0.5 leading-relaxed">
                {selectedLocalFood.benefit}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FDF0C4]/60 border border-[#EED88E] p-4 text-sm sm:text-[15px] text-[#4C3A06] font-medium">
          Tahukah kamu? Makanan bergizi seimbang <strong>tidak harus mahal</strong>. Bahan makanan
          lokal yang tersedia di lingkungan sekitar dapat dimanfaatkan untuk memenuhi kebutuhan gizi
          tubuh setiap hari.
        </div>
      </section>

      {/* 3. Hubungan dengan Kecakapan Hidup: Pilih Bekal Sekolahmu */}
      <section id="pilih-bekal" className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#FDE4CF] text-[#874312] flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Aktivitas: Pilih Bekal Sekolahmu
            </h2>
            <p className="text-sm text-[#4A5D50]">
              Pilihlah beberapa kartu makanan dan minuman untuk menyusun menu bekal sekolah dengan
              mempertimbangkan keberagaman gizi, kebersihan, dan kebutuhan tubuh.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BEKAL_CHOICES.map((item) => {
            const chosen = bekalItems.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleBekal(item.id)}
                aria-pressed={chosen}
                className={`text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-center gap-3 ${
                  chosen
                    ? 'bg-[#E9F3EC] border-[#3D7A55] ring-1 ring-[#3D7A55]'
                    : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1]'
                }`}
              >
                <span className="text-2xl shrink-0" aria-hidden="true">{item.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[#1E2D24]">{item.name}</p>
                  <p className="text-xs text-[#4A5D50]">{item.category}</p>
                </div>
                {chosen && <CheckCircle2 className="w-5 h-5 text-[#3D7A55] shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Feedback Bekal */}
        {bekalItems.length > 0 && (
          <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 space-y-2">
            <p className="font-display font-bold text-base text-[#255238]">
              Ringkasan Bekal Pilihanmu ({bekalItems.length} item):
            </p>
            <div className="flex flex-wrap gap-2">
              {chosenBekalObjects.map((b) => (
                <span
                  key={b.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#DCE6DC] text-xs font-semibold text-[#1E2D24]"
                >
                  <span aria-hidden="true">{b.emoji}</span>
                  <span>{b.name}</span>
                </span>
              ))}
            </div>
            <p className="text-sm text-[#35483C] pt-1">
              {lessHealthyCount > 0
                ? 'Petunjuk Nara: Ada pilihan yang tinggi gula/garam/minyak atau kurang higienis. Coba ganti dengan makanan bergizi beragam dan air putih, ya!'
                : healthyCount >= 4
                ? 'Mantap! Pilihan bekalmu sudah beragam, bersih, dan mendukung gizi seimbang.'
                : 'Bagus! Coba lengkapi lagi agar mencakup makanan pokok, lauk, sayur, buah, dan air putih.'}
            </p>
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="bekal-reason" className="block font-semibold text-[15px] text-[#1E2D24]">
            Jelaskan alasanmu memilih menu bekal sekolah tersebut:
          </label>
          <textarea
            id="bekal-reason"
            rows={2}
            value={bekalReason}
            onChange={(e) =>
              updateState((prev) => ({
                ...prev,
                misi2: { ...prev.misi2, bekalReason: e.target.value },
              }))
            }
            placeholder="Contoh: Saya memilih nasi, ayam panggang, sayur bayam, pisang, dan air putih karena..."
            className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] text-[#1E2D24] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
          />
        </div>
      </section>

      {/* 4. Pertanyaan Hubungkan */}
      <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#1E2D24]">Pertanyaan Hubungkan</h2>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="m2-q1" className="block font-semibold text-[15px] text-[#1E2D24]">
              1. Apa saja makanan yang biasanya kamu konsumsi di rumah?
            </label>
            <textarea
              id="m2-q1"
              rows={2}
              value={q1}
              onChange={(e) =>
                updateState((prev) => ({ ...prev, misi2: { ...prev.misi2, q1: e.target.value } }))
              }
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m2-q2" className="block font-semibold text-[15px] text-[#1E2D24]">
              2. Makanan lokal apa yang sering kamu temukan di lingkungan sekitarmu?
            </label>
            <textarea
              id="m2-q2"
              rows={2}
              value={q2}
              onChange={(e) =>
                updateState((prev) => ({ ...prev, misi2: { ...prev.misi2, q2: e.target.value } }))
              }
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="m2-q3" className="block font-semibold text-[15px] text-[#1E2D24]">
              3. Bagaimana cara memilih makanan agar kebutuhan gizi tubuhmu terpenuhi?
            </label>
            <textarea
              id="m2-q3"
              rows={2}
              value={q3}
              onChange={(e) =>
                updateState((prev) => ({ ...prev, misi2: { ...prev.misi2, q3: e.target.value } }))
              }
              className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-3 text-[15px] focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Simpan Jawaban</span>
            </button>

            <button
              type="button"
              onClick={() => {
                handleSave();
                navigateTo('misi-3');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <span>Lanjutkan ke Misi 3</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {(saved || saveNotice) && (
            <span className="text-xs font-semibold text-[#3D7A55]">
              Tersimpan di perangkat ini (penyimpanan lokal).
            </span>
          )}
        </div>
      </section>

      <PageNavFooter
        prevRoute="misi-1"
        prevLabel="Sebelumnya"
        nextRoute="misi-3"
        nextLabel="Lanjutkan ke Misi 3"
        onBeforeNext={() => markMissionComplete('h')}
      />
    </div>
  );
};

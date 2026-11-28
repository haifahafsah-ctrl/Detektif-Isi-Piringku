import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { buildStudentRowFromState, useLearning } from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import { PageNavFooter } from '../components/PageNavFooter';
import { EVALUATION_QUESTIONS } from '../data/curriculumData';

export const EvaluasiPage: React.FC = () => {
  const { state, updateState, navigateTo } = useLearning();
  const [warningMsg, setWarningMsg] = useState('');

  const ev = state.evaluasi;
  const answeredCount = Object.keys(ev.answers).length;

  const selectAnswer = (qId: number, key: string) => {
    if (ev.submitted) return;
    setWarningMsg('');
    updateState((prev) => ({
      ...prev,
      evaluasi: {
        ...prev.evaluasi,
        answers: {
          ...prev.evaluasi.answers,
          [qId]: key,
        },
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ev.studentName.trim() || !ev.studentClass.trim() || !ev.studentAbsen.trim()) {
      setWarningMsg('Lengkapi identitasmu (Nama, Kelas, dan Nomor Absen) terlebih dahulu, ya!');
      return;
    }

    const unanswered = EVALUATION_QUESTIONS.filter((q) => !ev.answers[q.id]);
    if (unanswered.length > 0) {
      setWarningMsg(
        `Masih ada ${unanswered.length} soal yang belum dijawab (Nomor: ${unanswered
          .map((q) => q.id)
          .join(', ')}). Pastikan semua soal sudah dijawab sebelum mengumpulkan!`
      );
      return;
    }

    let correctCount = 0;
    EVALUATION_QUESTIONS.forEach((q) => {
      if (ev.answers[q.id] === q.correct) correctCount += 1;
    });
    const score = Math.round((correctCount / 10) * 100);

    setWarningMsg('');
    updateState((prev) => ({
      ...prev,
      evaluasi: {
        ...prev.evaluasi,
        submitted: true,
        score,
      },
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setWarningMsg('');
    updateState((prev) => ({
      ...prev,
      evaluasi: {
        ...prev.evaluasi,
        answers: {},
        submitted: false,
        score: 0,
      },
    }));
  };

  const correctTotal = EVALUATION_QUESTIONS.filter((q) => ev.answers[q.id] === q.correct).length;
  const wrongTotal = EVALUATION_QUESTIONS.length - correctTotal;

  const getMotivationMessage = (score: number) => {
    if (score >= 90) {
      return 'Luar biasa! Kamu menunjukkan pemahaman yang sangat baik. Teruslah menerapkan kebiasaan hidup sehat!';
    }
    if (score >= 70) {
      return 'Bagus sekali! Kamu sudah memahami banyak hal tentang gizi seimbang. Yuk, pelajari kembali beberapa konsep agar semakin hebat!';
    }
    return 'Tetap semangat, Detektif Cilik! Kamu dapat menjelajahi kembali materi dan mencoba evaluasi sekali lagi.';
  };

  const handleDownloadResult = () => {
    const rows = EVALUATION_QUESTIONS.map((q) => {
      const userAns = ev.answers[q.id] || '-';
      const ok = userAns === q.correct ? 'Benar' : 'Salah';
      return `Soal ${q.id}: Jawabanmu ${userAns} | Kunci ${q.correct} (${ok}) - ${q.explanation}`;
    }).join('\n');

    const content = `HASIL EVALUASI AKHIR - DETEKTIF ISI PIRINGKU
==================================================
Nama          : ${ev.studentName}
Kelas         : ${ev.studentClass}
Nomor Absen   : ${ev.studentAbsen}
Nilai Akhir   : ${ev.score} / 100
Jawaban Benar : ${correctTotal}
Jawaban Salah : ${wrongTotal}
Pesan         : ${getMotivationMessage(ev.score)}

RINCIAN JAWABAN & PEMBAHASAN:
${rows}
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Hasil_Evaluasi_${(ev.studentName || 'Peserta_Didik').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTeacherPackage = () => {
    const row = buildStudentRowFromState(state);
    const payload = {
      app: 'Detektif Isi Piringku',
      exportedAt: new Date().toISOString(),
      row,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Paket_Hasil_${(ev.studentName || 'Murid').replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
          Evaluasi Akhir Pembelajaran · IPAS Fase C
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
          Uji Kemampuan Detektif Gizi
        </h1>
      </div>

      <NaraGuide
        pose={ev.submitted ? 'celebrating' : 'explaining'}
        message={
          ev.submitted
            ? getMotivationMessage(ev.score)
            : 'Hebat! Kamu sudah menyelesaikan seluruh misi. Sekarang, yuk, tunjukkan pemahamanmu dengan menjawab pertanyaan berikut!'
        }
      />

      {/* Hasil Evaluasi (Hanya tampil setelah mengumpulkan) */}
      {ev.submitted && (
        <section className="bg-white rounded-3xl border-2 border-[#3D7A55] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 rounded-2xl bg-[#E9F3EC] border border-[#C5DEC9] p-6 text-center space-y-1">
              <p className="text-xs font-bold text-[#255238] uppercase tracking-wider">Nilai Akhir</p>
              <p className="font-display text-5xl font-extrabold text-[#1E2D24] tabular-nums">
                {ev.score}
              </p>
              <p className="text-xs font-semibold text-[#4A5D50] tabular-nums">
                Skor Maksimal 100
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="text-sm text-[#35483C]">
                <strong>Nama:</strong> {ev.studentName} · <strong>Kelas:</strong> {ev.studentClass}{' '}
                · <strong>No. Absen:</strong> {ev.studentAbsen}
              </div>
              <div className="flex flex-wrap gap-4 text-sm font-bold">
                <span className="inline-flex items-center gap-1.5 text-[#255238] tabular-nums">
                  <CheckCircle2 className="w-4 h-4" />
                  Jawaban Benar: {correctTotal}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#8C2B4D] tabular-nums">
                  <XCircle className="w-4 h-4" />
                  Jawaban Salah: {wrongTotal}
                </span>
              </div>
              <p className="text-[15px] font-medium text-[#1E2D24] bg-[#FDF0C4]/60 border border-[#EED88E] rounded-xl p-3.5">
                {getMotivationMessage(ev.score)}
              </p>
              <p className="text-xs text-[#4A5D50]">
                Hasil ini tersimpan secara lokal di perangkat ini. Unduh hasilnya jika perlu diserahkan kepada guru.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDownloadResult}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Hasil Evaluasi</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTeacherPackage}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FDF0C4] hover:bg-[#F6E29D] border border-[#EED88E] text-[#4C3A06] text-sm font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Paket Data untuk Guru (.json)</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('materi')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-bold text-[#1E2D24] cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Pelajari Kembali Materi</span>
            </button>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F2C39A] bg-[#FDE4CF]/60 hover:bg-[#FDE4CF] text-sm font-bold text-[#874312] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Coba Evaluasi Lagi</span>
            </button>
          </div>
        </section>
      )}

      {/* Identitas & Petunjuk Pengerjaan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-3xl border border-[#DCE6DC] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#1E2D24]">
            Identitas Peserta Didik
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1 sm:col-span-1">
              <label htmlFor="ev-name" className="block text-xs font-semibold text-[#35483C]">
                Nama Lengkap
              </label>
              <input
                id="ev-name"
                type="text"
                disabled={ev.submitted}
                value={ev.studentName}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    evaluasi: { ...prev.evaluasi, studentName: e.target.value },
                  }))
                }
                placeholder="Nama kamu"
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="ev-class" className="block text-xs font-semibold text-[#35483C]">
                Kelas
              </label>
              <input
                id="ev-class"
                type="text"
                disabled={ev.submitted}
                value={ev.studentClass}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    evaluasi: { ...prev.evaluasi, studentClass: e.target.value },
                  }))
                }
                placeholder="Contoh: V A"
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="ev-absen" className="block text-xs font-semibold text-[#35483C]">
                Nomor Absen
              </label>
              <input
                id="ev-absen"
                type="text"
                disabled={ev.submitted}
                value={ev.studentAbsen}
                onChange={(e) =>
                  updateState((prev) => ({
                    ...prev,
                    evaluasi: { ...prev.evaluasi, studentAbsen: e.target.value },
                  }))
                }
                placeholder="Contoh: 12"
                className="w-full rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 bg-[#F1F6F1] rounded-3xl border border-[#C5DEC9] p-6 space-y-2.5">
          <h2 className="font-display text-xl font-bold text-[#255238]">Petunjuk Pengerjaan</h2>
          <ol className="list-decimal list-inside text-sm text-[#35483C] space-y-1">
            <li>Bacalah setiap soal dengan teliti.</li>
            <li>Pilihlah satu jawaban yang paling tepat.</li>
            <li>Pastikan seluruh soal telah dijawab.</li>
            <li>Periksa kembali jawaban sebelum mengirimkannya.</li>
            <li>Klik tombol “Kumpulkan Jawaban” apabila sudah selesai.</li>
          </ol>
        </section>
      </div>

      {/* Indikator Progres Soal */}
      {!ev.submitted && (
        <div className="bg-white rounded-2xl border border-[#DCE6DC] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[#1E2D24]">
            Indikator Pengerjaan Soal:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {EVALUATION_QUESTIONS.map((q) => {
              const answered = Boolean(ev.answers[q.id]);
              return (
                <span
                  key={q.id}
                  className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center tabular-nums ${
                    answered
                      ? 'bg-[#3D7A55] text-white'
                      : 'bg-[#FAF8F3] border border-[#DCE6DC] text-[#55695B]'
                  }`}
                >
                  {q.id}
                </span>
              );
            })}
          </div>
          <span className="text-sm font-bold text-[#3D7A55] tabular-nums">
            {answeredCount} / 10 Terjawab
          </span>
        </div>
      )}

      {/* Daftar 10 Soal Evaluasi */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {EVALUATION_QUESTIONS.map((q) => {
          const chosen = ev.answers[q.id];
          const isCorrect = chosen === q.correct;

          return (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-[#DCE6DC] p-5 sm:p-6 space-y-4"
            >
              <p className="font-semibold text-base text-[#1E2D24]">
                <span className="font-display font-bold text-[#3D7A55] mr-2 tabular-nums">
                  {q.id}.
                </span>
                {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt) => {
                  const selected = chosen === opt.key;
                  const showCorrectKey = ev.submitted && opt.key === q.correct;
                  const showWrongSelected = ev.submitted && selected && opt.key !== q.correct;

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={ev.submitted}
                      onClick={() => selectAnswer(q.id, opt.key)}
                      className={`text-left rounded-xl border px-4 py-3 text-sm sm:text-[15px] transition-all flex items-start gap-2.5 ${
                        showCorrectKey
                          ? 'bg-[#E9F3EC] border-[#3D7A55] text-[#1E462C] font-bold'
                          : showWrongSelected
                          ? 'bg-[#FCE4EC] border-[#C94A5A] text-[#7D2443] font-semibold'
                          : selected
                          ? 'bg-[#3D7A55] border-[#3D7A55] text-white font-semibold'
                          : 'bg-[#FAF8F3] border-[#DCE6DC] hover:bg-[#F1F6F1] text-[#1E2D24] cursor-pointer'
                      }`}
                    >
                      <span className="font-bold shrink-0">{opt.key}.</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {/* Kunci Jawaban & Pembahasan HANYA muncul setelah disubmit */}
              {ev.submitted && (
                <div
                  className={`rounded-xl p-3.5 text-sm border ${
                    isCorrect
                      ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                      : 'bg-[#FCE4EC] border-[#F2BDCE] text-[#7D2443]'
                  }`}
                >
                  <p className="font-bold">
                    {isCorrect
                      ? `Benar! (Kunci Jawaban: ${q.correct})`
                      : `Belum tepat. Kunci Jawaban: ${q.correct}`}
                  </p>
                  <p className="mt-0.5">
                    <strong>Pembahasan:</strong> {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {warningMsg && (
          <div className="rounded-2xl bg-[#FDF0C4] border border-[#EED88E] p-4 flex items-start gap-3 text-[#4C3A06]">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-bold">{warningMsg}</p>
          </div>
        )}

        {!ev.submitted && (
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#3D7A55] hover:bg-[#316344] text-white text-base font-bold transition-colors cursor-pointer"
            >
              <Send className="w-5 h-5" />
              <span>Kumpulkan Jawaban</span>
            </button>
          </div>
        )}
      </form>

      <PageNavFooter
        prevRoute="misi-6"
        prevLabel="Sebelumnya"
        nextRoute="pengembang"
        nextLabel="Informasi Pengembang & Kampus"
      />
    </div>
  );
};

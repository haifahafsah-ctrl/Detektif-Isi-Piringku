import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FilePlus2,
  FileSpreadsheet,
  LogOut,
  Plus,
  RefreshCw,
  Upload,
} from 'lucide-react';
import {
  buildStudentRowFromState,
  useLearning,
} from '../context/LearningContext';
import { NaraGuide } from '../components/NaraGuide';
import {
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  appendSheetRows,
  createStudentResultsSpreadsheet,
  extractSpreadsheetId,
  getSpreadsheetMetadata,
  readSheetValues,
  SHEET_HEADERS,
  SpreadsheetMetadata,
} from '../services/googleSheets';

interface PendingMutation {
  title: string;
  description: string;
  confirmLabel: string;
  action: (token: string) => Promise<void>;
}

export const GuruDashboardPage: React.FC = () => {
  const { state, updateState, navigateTo } = useLearning();

  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [sheetInput, setSheetInput] = useState(state.teacherSpreadsheetId || '');
  const [metadata, setMetadata] = useState<SpreadsheetMetadata | null>(null);
  const [selectedTab, setSelectedTab] = useState<string>('');
  const [sheetRows, setSheetRows] = useState<string[][]>([]);
  const [loadingSheet, setLoadingSheet] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Manual / quick-add student row form
  const [manualName, setManualName] = useState('');
  const [manualClass, setManualClass] = useState('');
  const [manualAbsen, setManualAbsen] = useState('');
  const [manualScore, setManualScore] = useState('');
  const [manualNote, setManualNote] = useState('');

  // Mandatory explicit confirmation dialog before mutating Google Sheets
  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const loadSpreadsheet = async (token: string, id: string, preferredTab?: string) => {
    setLoadingSheet(true);
    setStatusMsg(null);
    try {
      const meta = await getSpreadsheetMetadata(token, id);
      setMetadata(meta);
      const tabToUse =
        preferredTab && meta.tabs.some((t) => t.title === preferredTab)
          ? preferredTab
          : meta.tabs[0]?.title || '';
      setSelectedTab(tabToUse);
      if (tabToUse) {
        const rows = await readSheetValues(token, id, tabToUse);
        setSheetRows(rows);
      } else {
        setSheetRows([]);
      }
      updateState((prev) => ({ ...prev, teacherSpreadsheetId: id }));
      setSheetInput(id);
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal memuat Google Sheets.',
      });
    } finally {
      setLoadingSheet(false);
    }
  };

  useEffect(() => {
    const checkInitialSheet = async () => {
      if (needsAuth || !state.teacherSpreadsheetId) return;
      const token = await getAccessToken();
      if (token) {
        loadSpreadsheet(token, state.teacherSpreadsheetId);
      }
    };
    checkInitialSheet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsAuth]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setStatusMsg(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setNeedsAuth(false);
        if (state.teacherSpreadsheetId) {
          await loadSpreadsheet(result.accessToken, state.teacherSpreadsheetId);
        }
      }
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text:
          err instanceof Error
            ? err.message
            : 'Gagal masuk dengan akun Google. Silakan coba lagi.',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setMetadata(null);
    setSheetRows([]);
  };

  const handleConnectExisting = async (e: React.FormEvent) => {
    e.preventDefault();
    const extracted = extractSpreadsheetId(sheetInput);
    if (!extracted) {
      setStatusMsg({
        type: 'err',
        text: 'Tautan atau ID Google Sheets tidak valid. Tempelkan tautan lengkap Google Sheets Anda.',
      });
      return;
    }
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    await loadSpreadsheet(token, extracted);
  };

  const handleTabChange = async (newTab: string) => {
    setSelectedTab(newTab);
    if (!metadata) return;
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setLoadingSheet(true);
    try {
      const rows = await readSheetValues(token, metadata.spreadsheetId, newTab);
      setSheetRows(rows);
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal membaca tab Google Sheets.',
      });
    } finally {
      setLoadingSheet(false);
    }
  };

  const requestCreateNewSpreadsheet = () => {
    const localRow = buildStudentRowFromState(state);
    setPendingMutation({
      title: 'Buat Google Sheets Baru?',
      description:
        'Aplikasi akan membuat spreadsheet baru di Google Sheets Anda berjudul "Rekap Hasil Pekerjaan Murid - Detektif Isi Piringku" dengan kolom rekap lengkap dan mengisi 1 baris data hasil murid dari perangkat ini.',
      confirmLabel: 'Buat Google Sheets',
      action: async (token) => {
        const created = await createStudentResultsSpreadsheet(
          token,
          'Rekap Hasil Pekerjaan Murid - Detektif Isi Piringku',
          [localRow]
        );
        updateState((prev) => ({ ...prev, teacherSpreadsheetId: created.spreadsheetId }));
        setSheetInput(created.spreadsheetId);
        setMetadata(created);
        setSelectedTab(created.tabs[0]?.title || 'Hasil Pekerjaan Murid');
        const rows = await readSheetValues(
          token,
          created.spreadsheetId,
          created.tabs[0]?.title || 'Hasil Pekerjaan Murid'
        );
        setSheetRows(rows);
        setStatusMsg({
          type: 'ok',
          text: 'Spreadsheet baru berhasil dibuat dan terhubung dengan hasil pekerjaan murid!',
        });
      },
    });
  };

  const requestSyncLocalStudent = () => {
    if (!metadata || !selectedTab) return;
    const localRow = buildStudentRowFromState(state);
    setPendingMutation({
      title: 'Kirim Data Hasil Murid ke Google Sheets?',
      description: `Aplikasi akan menambahkan 1 baris baru atas nama "${localRow[1]}" ke spreadsheet "${metadata.title}" pada tab "${selectedTab}".`,
      confirmLabel: 'Konfirmasi & Kirim',
      action: async (token) => {
        await appendSheetRows(token, metadata.spreadsheetId, selectedTab, [localRow]);
        const rows = await readSheetValues(token, metadata.spreadsheetId, selectedTab);
        setSheetRows(rows);
        setStatusMsg({
          type: 'ok',
          text: `Data hasil pekerjaan "${localRow[1]}" berhasil ditambahkan ke Google Sheets.`,
        });
      },
    });
  };

  const requestAddManualRow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!metadata || !selectedTab || !manualName.trim()) return;
    const scoreNum = Number(manualScore);
    const predikat =
      manualScore.trim() === ''
        ? 'Belum Evaluasi'
        : scoreNum >= 90
        ? 'Sangat Baik'
        : scoreNum >= 70
        ? 'Baik'
        : 'Perlu Bimbingan';

    const newRow = [
      new Date().toLocaleDateString('id-ID'),
      manualName.trim(),
      manualClass.trim() || '-',
      manualAbsen.trim() || '-',
      'Dicatat Guru',
      'Terverifikasi',
      manualNote.trim() || '-',
      '-',
      '-',
      manualScore.trim() || '-',
      predikat,
    ];

    setPendingMutation({
      title: 'Tambahkan Catatan Murid ke Google Sheets?',
      description: `Aplikasi akan menambahkan 1 baris baru untuk murid "${manualName.trim()}" ke tab "${selectedTab}" di spreadsheet "${metadata.title}".`,
      confirmLabel: 'Tambahkan ke Sheets',
      action: async (token) => {
        await appendSheetRows(token, metadata.spreadsheetId, selectedTab, [newRow]);
        const rows = await readSheetValues(token, metadata.spreadsheetId, selectedTab);
        setSheetRows(rows);
        setManualName('');
        setManualClass('');
        setManualAbsen('');
        setManualScore('');
        setManualNote('');
        setStatusMsg({
          type: 'ok',
          text: `Baris untuk "${newRow[1]}" berhasil ditambahkan ke Google Sheets.`,
        });
      },
    });
  };

  const handleImportJsonStudent = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !metadata || !selectedTab) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!Array.isArray(parsed.row) || parsed.row.length < 5) {
          setStatusMsg({
            type: 'err',
            text: 'Format file JSON hasil murid tidak sesuai. Pastikan file berasal dari tombol "Unduh Paket Data untuk Guru".',
          });
          return;
        }
        const importedRow: string[] = parsed.row.map((v: unknown) => String(v ?? '-'));
        setPendingMutation({
          title: 'Impor Hasil Pekerjaan Murid ke Google Sheets?',
          description: `File "${file.name}" berisi hasil pekerjaan atas nama "${importedRow[1] || 'Murid'}". Data akan ditambahkan ke tab "${selectedTab}" di spreadsheet "${metadata.title}".`,
          confirmLabel: 'Impor & Simpan ke Sheets',
          action: async (token) => {
            await appendSheetRows(token, metadata.spreadsheetId, selectedTab, [importedRow]);
            const rows = await readSheetValues(token, metadata.spreadsheetId, selectedTab);
            setSheetRows(rows);
            setStatusMsg({
              type: 'ok',
              text: `Hasil pekerjaan dari file "${file.name}" berhasil dimasukkan ke Google Sheets.`,
            });
          },
        });
      } catch {
        setStatusMsg({
          type: 'err',
          text: 'File gagal dibaca sebagai JSON hasil murid.',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const executePendingMutation = async () => {
    if (!pendingMutation) return;
    const token = await getAccessToken();
    if (!token) {
      setPendingMutation(null);
      setNeedsAuth(true);
      return;
    }
    setIsMutating(true);
    try {
      await pendingMutation.action(token);
      setPendingMutation(null);
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal memperbarui Google Sheets.',
      });
      setPendingMutation(null);
    } finally {
      setIsMutating(false);
    }
  };

  const localStudentRow = buildStudentRowFromState(state);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs sm:text-sm font-semibold text-[#3D7A55]">
            Panel Pendidik · Rekap Hasil Pekerjaan Murid
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E2D24]">
            Google Sheets Hasil Pekerjaan Murid
          </h1>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('beranda')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold text-[#255238] self-start cursor-pointer"
        >
          <span>Pratinjau Halaman Murid</span>
        </button>
      </div>

      <NaraGuide
        pose="explaining"
        message="Selamat datang, Bapak/Ibu Guru! Di halaman ini Bapak/Ibu dapat menghubungkan akun Google untuk membuat atau membuka Google Sheets berisi rekap hasil pekerjaan murid."
      />

      {/* Google Sign-In Gate / Account Bar */}
      {needsAuth ? (
        <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 sm:p-8 space-y-5 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#E9F3EC] text-[#255238] flex items-center justify-center mx-auto">
            <FileSpreadsheet className="w-8 h-8" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
              Hubungkan Google Sheets Guru
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4A5D50] leading-relaxed">
              Masuk dengan akun Google Anda untuk membuat spreadsheet rekap baru atau membaca dan
              memperbarui Google Sheets hasil pekerjaan murid secara langsung.
            </p>
          </div>

          <div className="flex justify-center pt-1">
            <button
              type="button"
              disabled={isLoggingIn}
              onClick={handleLogin}
              className="gsi-material-button inline-flex items-center gap-3 px-5 py-2.5 rounded-xl border border-[#747775] bg-white hover:bg-[#F8FAFC] text-[#1F1F1F] text-sm font-medium shadow-xs transition-colors cursor-pointer disabled:opacity-60"
            >
              <span className="gsi-material-button-icon w-5 h-5 shrink-0">
                <svg
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  style={{ display: 'block', width: '20px', height: '20px' }}
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                  <path fill="none" d="M0 0h48v48H0z" />
                </svg>
              </span>
              <span className="gsi-material-button-contents font-semibold">
                {isLoggingIn ? 'Menghubungkan...' : 'Sign in with Google'}
              </span>
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Authenticated Header */}
          <section className="bg-white rounded-2xl border border-[#DCE6DC] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#E9F3EC] text-[#255238] flex items-center justify-center font-display font-bold">
                {(user?.displayName || user?.email || 'G')[0].toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E2D24]">
                  {user?.displayName || 'Akun Google Guru'}
                </p>
                <p className="text-xs text-[#4A5D50]">{user?.email || 'Terhubung ke Google Sheets'}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-[#FAF8F3] hover:bg-[#FCE4EC] text-xs font-semibold text-[#35483C] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar Google</span>
            </button>
          </section>

          {/* Connect or Create Google Sheet */}
          <section className="bg-white rounded-3xl border border-[#DCE6DC] p-6 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#1E2D24]">
                  Pilih atau Buat Google Sheets Rekap Kelas
                </h2>
                <p className="text-sm text-[#4A5D50]">
                  Buat spreadsheet baru otomatis atau tempel tautan Google Sheets yang sudah Anda miliki.
                </p>
              </div>

              <button
                type="button"
                onClick={requestCreateNewSpreadsheet}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold shrink-0 cursor-pointer"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>Buat Google Sheets Baru</span>
              </button>
            </div>

            <form onSubmit={handleConnectExisting} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={sheetInput}
                onChange={(e) => setSheetInput(e.target.value)}
                placeholder="Tempel URL Google Sheets (https://docs.google.com/spreadsheets/d/...) atau ID Spreadsheet"
                className="flex-1 rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3D7A55]"
              />
              <button
                type="submit"
                disabled={loadingSheet}
                className="px-5 py-2.5 rounded-xl bg-[#E88D48] hover:bg-[#D17835] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {loadingSheet ? 'Memuat...' : 'Buka Spreadsheet'}
              </button>
            </form>

            {statusMsg && (
              <div
                className={`rounded-2xl border p-4 flex items-start gap-3 text-sm font-semibold ${
                  statusMsg.type === 'ok'
                    ? 'bg-[#E9F3EC] border-[#A7CEB4] text-[#1E462C]'
                    : 'bg-[#FCE4EC] border-[#F2BDCE] text-[#7D2443]'
                }`}
              >
                {statusMsg.type === 'ok' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <span>{statusMsg.text}</span>
              </div>
            )}
          </section>

          {/* Active Spreadsheet View */}
          {metadata && (
            <section className="bg-white rounded-3xl border border-[#C5DEC9] p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#ECEFE9]">
                <div>
                  <p className="text-xs font-semibold text-[#3D7A55]">Google Sheets Terhubung</p>
                  <h2 className="font-display text-2xl font-bold text-[#1E2D24]">
                    {metadata.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={selectedTab}
                    onChange={(e) => handleTabChange(e.target.value)}
                    aria-label="Pilih Tab Sheet"
                    className="rounded-xl border border-[#C5DEC9] bg-[#FAF8F3] px-3 py-2 text-sm font-semibold"
                  >
                    {metadata.tabs.map((tab) => (
                      <option key={tab.sheetId} value={tab.title}>
                        Tab: {tab.title}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={async () => {
                      const token = await getAccessToken();
                      if (token) loadSpreadsheet(token, metadata.spreadsheetId, selectedTab);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#F1F6F1] text-sm font-semibold cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${loadingSheet ? 'animate-spin' : ''}`} />
                    <span>Muat Ulang</span>
                  </button>

                  <a
                    href={metadata.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold"
                  >
                    <span>Buka di Google Sheets</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Actions: Sync Local Device Student Work OR Import Student JSON */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] p-4 flex flex-col justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-base text-[#255238]">
                      Rekam Data Murid dari Perangkat Ini
                    </p>
                    <p className="text-xs text-[#35483C] mt-1">
                      Nama: <strong>{localStudentRow[1]}</strong> · Kelas:{' '}
                      <strong>{localStudentRow[2]}</strong> · Progres:{' '}
                      <strong>{localStudentRow[4]}</strong> · Nilai Evaluasi:{' '}
                      <strong>{localStudentRow[9]}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={requestSyncLocalStudent}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-xs sm:text-sm font-bold self-start cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Kirim ke Google Sheets</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-[#FDF0C4]/60 border border-[#EED88E] p-4 flex flex-col justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-base text-[#6A5209]">
                      Impor File Hasil Pekerjaan Murid (.json)
                    </p>
                    <p className="text-xs text-[#4C3A06] mt-1">
                      Murid dapat mengunduh paket data `.json` pada halaman Evaluasi, lalu guru
                      mengimpornya langsung ke Google Sheets di sini.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#C79A21] hover:bg-[#FDF0C4] text-[#4C3A06] text-xs sm:text-sm font-bold self-start cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>Pilih File Hasil Murid (.json)</span>
                    <input
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJsonStudent}
                      className="sr-only"
                    />
                  </label>
                </div>
              </div>

              {/* Live Spreadsheet Table */}
              <div className="overflow-x-auto rounded-2xl border border-[#DCE6DC]">
                {sheetRows.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#4A5D50]">
                    Tab ini masih kosong. Kirim data hasil murid atau tambahkan baris baru di bawah.
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#E9F3EC] text-[#1E2D24]">
                        {(sheetRows[0] || SHEET_HEADERS).map((cell, cIdx) => (
                          <th
                            key={cIdx}
                            className="px-3.5 py-3 font-bold border-b border-[#C5DEC9] whitespace-nowrap"
                          >
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sheetRows.slice(1).map((row, rIdx) => (
                        <tr key={rIdx} className="odd:bg-white even:bg-[#FAF8F3] border-b border-[#ECEFE9]">
                          {(sheetRows[0] || SHEET_HEADERS).map((_, cIdx) => (
                            <td key={cIdx} className="px-3.5 py-2.5 text-[#35483C] align-top">
                              {row[cIdx] || '-'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>

              {/* Quick Manual Add Row */}
              <form
                onSubmit={requestAddManualRow}
                className="rounded-2xl bg-[#FAF8F3] border border-[#DCE6DC] p-4 space-y-3"
              >
                <p className="font-display font-bold text-sm text-[#1E2D24]">
                  Tambah Catatan Hasil Murid Secara Manual ke Google Sheets
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <input
                    type="text"
                    required
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="Nama Murid / Kelompok"
                    className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={manualClass}
                    onChange={(e) => setManualClass(e.target.value)}
                    placeholder="Kelas (mis. V A)"
                    className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={manualAbsen}
                    onChange={(e) => setManualAbsen(e.target.value)}
                    placeholder="No. Absen"
                    className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={manualScore}
                    onChange={(e) => setManualScore(e.target.value)}
                    placeholder="Nilai (0-100)"
                    className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={manualNote}
                    onChange={(e) => setManualNote(e.target.value)}
                    placeholder="Catatan singkat"
                    className="rounded-xl border border-[#C5DEC9] bg-white px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambahkan ke Google Sheets</span>
                </button>
              </form>
            </section>
          )}
        </div>
      )}

      {/* Explicit Confirmation Modal for Mutating Google Sheets Operations */}
      {pendingMutation && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-sheet-title"
        >
          <div className="bg-white rounded-3xl border border-[#DCE6DC] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="confirm-sheet-title" className="font-display text-xl font-bold text-[#1E2D24]">
              {pendingMutation.title}
            </h3>
            <p className="text-sm text-[#35483C] leading-relaxed">
              {pendingMutation.description}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isMutating}
                onClick={() => setPendingMutation(null)}
                className="px-4 py-2.5 rounded-xl border border-[#DCE6DC] bg-white hover:bg-[#FAF8F3] text-sm font-semibold text-[#35483C] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={isMutating}
                onClick={executePendingMutation}
                className="px-5 py-2.5 rounded-xl bg-[#3D7A55] hover:bg-[#316344] text-white text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {isMutating ? 'Menyimpan...' : pendingMutation.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

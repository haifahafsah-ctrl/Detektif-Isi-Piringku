export interface SpreadsheetTab {
  sheetId: number;
  title: string;
}

export interface SpreadsheetMetadata {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  tabs: SpreadsheetTab[];
}

export const SHEET_HEADERS = [
  'Tanggal Simpan',
  'Nama Murid / Kelompok',
  'Kelas',
  'Nomor Absen',
  'Progres Misi DHETIK',
  'Status LKPD',
  'Ringkasan Diskusi Kasus Andi',
  'Rancangan Menu Sehat',
  'Janji Detektif Gizi',
  'Nilai Evaluasi Akhir',
  'Keterangan Nilai',
];

export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) return match[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

function quoteSheetRange(sheetTitle: string, cellRange: string): string {
  const escaped = sheetTitle.replace(/'/g, "''");
  return encodeURIComponent(`'${escaped}'!${cellRange}`);
}

export async function getSpreadsheetMetadata(
  accessToken: string,
  spreadsheetId: string
): Promise<SpreadsheetMetadata> {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties(sheetId,title)`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Gagal membuka spreadsheet (kode ${res.status}).`
    );
  }

  const data = await res.json();
  const tabs: SpreadsheetTab[] = (data.sheets || []).map(
    (s: { properties?: { sheetId?: number; title?: string } }) => ({
      sheetId: s.properties?.sheetId ?? 0,
      title: s.properties?.title || 'Rekap',
    })
  );

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || 'Spreadsheet Hasil Murid',
    spreadsheetUrl:
      data.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}/edit`,
    tabs,
  };
}

export async function readSheetValues(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string
): Promise<string[][]> {
  const encodedRange = quoteSheetRange(sheetTitle, 'A1:K200');
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodedRange}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Gagal membaca isi sheet (kode ${res.status}).`
    );
  }

  const data = await res.json();
  return Array.isArray(data.values) ? data.values : [];
}

export async function createStudentResultsSpreadsheet(
  accessToken: string,
  title: string,
  initialRows: string[][] = []
): Promise<SpreadsheetMetadata> {
  const sheetTabTitle = 'Hasil Pekerjaan Murid';
  const res = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title,
      },
      sheets: [
        {
          properties: {
            title: sheetTabTitle,
          },
        },
      ],
    }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Gagal membuat Google Sheets baru (kode ${res.status}).`
    );
  }

  const created = await res.json();
  const spreadsheetId: string = created.spreadsheetId;

  const valuesToWrite = [SHEET_HEADERS, ...initialRows];
  await updateSheetRange(
    accessToken,
    spreadsheetId,
    sheetTabTitle,
    `A1:K${valuesToWrite.length}`,
    valuesToWrite
  );

  return {
    spreadsheetId,
    title: created.properties?.title || title,
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
    tabs: [{ sheetId: 0, title: sheetTabTitle }],
  };
}

export async function appendSheetRows(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  rows: string[][]
): Promise<void> {
  const encodedRange = quoteSheetRange(sheetTitle, 'A1:K1');
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodedRange}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: rows,
      }),
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Gagal menambahkan baris ke Google Sheets (kode ${res.status}).`
    );
  }
}

export async function updateSheetRange(
  accessToken: string,
  spreadsheetId: string,
  sheetTitle: string,
  cellRange: string,
  values: string[][]
): Promise<void> {
  const encodedRange = quoteSheetRange(sheetTitle, cellRange);
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId
    )}/values/${encodedRange}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values,
      }),
    }
  );

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(
      errData?.error?.message || `Gagal memperbarui data Google Sheets (kode ${res.status}).`
    );
  }
}

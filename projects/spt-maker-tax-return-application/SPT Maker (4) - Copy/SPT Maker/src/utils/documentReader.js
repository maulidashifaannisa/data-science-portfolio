
import * as XLSX from 'xlsx'

// Membaca file Excel atau CSV.
export async function readSpreadsheet(file) {
  if (!file) {
    throw new Error('File belum dipilih.')
  }

  const buffer = await file.arrayBuffer()

  const workbook = XLSX.read(buffer, {
    type: 'array',
    cellDates: true
  })

  if (!workbook.SheetNames.length) {
    throw new Error('File tidak memiliki lembar kerja.')
  }

  const sheetName = workbook.SheetNames[0]
  const worksheet = workbook.Sheets[sheetName]

  const rows = XLSX.utils.sheet_to_json(worksheet, {
    defval: '',
    raw: false
  })

  if (!rows.length) {
    throw new Error('Tidak ditemukan data pada file.')
  }

  return {
    fileName: file.name,
    sheetName,
    totalRows: rows.length,
    columns: Object.keys(rows[0]),
    data: rows
  }
}

// Menormalkan nama kolom agar variasi penulisan dapat dikenali.
function normalizeHeader(value) {
  return String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '')
}

// Mencari kolom berdasarkan beberapa kemungkinan nama.
function findColumn(columns, candidates) {
  const normalizedColumns = columns.map(column => ({
    original: column,
    normalized: normalizeHeader(column)
  }))

  // Utamakan kecocokan nama yang persis.
  for (const candidate of candidates) {
    const match = normalizedColumns.find(
      column => column.normalized === normalizeHeader(candidate)
    )

    if (match) return match.original
  }

  // Berikutnya, cari nama kolom yang mengandung kata kunci.
  for (const candidate of candidates) {
    const keyword = normalizeHeader(candidate)

    const match = normalizedColumns.find(
      column => column.normalized.includes(keyword)
    )

    if (match) return match.original
  }

  return null
}

// Mengubah nominal menjadi angka.
function parseAmount(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null
  }

  if (value === null || value === undefined || value === '') {
    return null
  }

  let text = String(value).trim()

  if (!text) return null

  const isNegative = /^\(.*\)$/.test(text)

  text = text
    .replace(/[Rr][Pp]\.?/g, '')
    .replace(/IDR/gi, '')
    .replace(/\s/g, '')
    .replace(/[^\d.,-]/g, '')

  if (!text || !/\d/.test(text)) return null

  // Jika terdapat titik dan koma, pemisah paling kanan dianggap desimal.
  if (text.includes('.') && text.includes(',')) {
    if (text.lastIndexOf(',') > text.lastIndexOf('.')) {
      text = text.replace(/\./g, '').replace(',', '.')
    } else {
      text = text.replace(/,/g, '')
    }
  } else if (text.includes(',')) {
    const parts = text.split(',')

    if (parts.length === 2 && parts[1].length <= 2) {
      text = text.replace(',', '.')
    } else {
      text = text.replace(/,/g, '')
    }
  } else if (text.includes('.')) {
    const parts = text.split('.')

    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3)) {
      text = text.replace(/\./g, '')
    }
  }

  const number = Number(text)

  if (!Number.isFinite(number)) return null

  return isNegative ? -Math.abs(number) : number
}

// Membaca bulan dari nama bulan Indonesia atau Inggris.
function parseMonthName(value) {
  const monthNames = {
    januari: 0,
    january: 0,
    jan: 0,
    februari: 1,
    february: 1,
    feb: 1,
    maret: 2,
    march: 2,
    mar: 2,
    april: 3,
    apr: 3,
    mei: 4,
    may: 4,
    juni: 5,
    june: 5,
    jun: 5,
    juli: 6,
    july: 6,
    jul: 6,
    agustus: 7,
    august: 7,
    agu: 7,
    aug: 7,
    september: 8,
    sep: 8,
    oktober: 9,
    october: 9,
    okt: 9,
    oct: 9,
    november: 10,
    nov: 10,
    desember: 11,
    december: 11,
    des: 11,
    dec: 11
  }

  const text = String(value ?? '').trim().toLowerCase()

  for (const [name, month] of Object.entries(monthNames)) {
    if (text.includes(name)) {
      return month
    }
  }

  return null
}

// Mengambil bulan dan tahun dari berbagai format tanggal.
function parseDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return {
      month: value.getMonth(),
      year: value.getFullYear()
    }
  }

  if (typeof value === 'number' && value > 20000 && value < 80000) {
    const date = XLSX.SSF.parse_date_code(value)

    if (date) {
      return {
        month: date.m - 1,
        year: date.y
      }
    }
  }

  const text = String(value ?? '').trim()

  if (!text) return null

  // Format tahun-bulan-hari: 2025-01-31.
  let match = text.match(/^(\d{4})[-/.](\d{1,2})(?:[-/.](\d{1,2}))?$/)

  if (match) {
    const year = Number(match[1])
    const month = Number(match[2])

    if (month >= 1 && month <= 12) {
      return { month: month - 1, year }
    }
  }

  // Format hari-bulan-tahun: 31/01/2025 atau 31-01-2025.
  match = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/)

  if (match) {
    const month = Number(match[2])
    const year = Number(match[3])

    if (month >= 1 && month <= 12) {
      return { month: month - 1, year }
    }
  }

  // Format bulan/tahun: 01/2025.
  match = text.match(/^(\d{1,2})[-/.](\d{4})$/)

  if (match) {
    const month = Number(match[1])
    const year = Number(match[2])

    if (month >= 1 && month <= 12) {
      return { month: month - 1, year }
    }
  }

  // Format nama bulan, misalnya Januari 2025.
  const monthByName = parseMonthName(text)

  if (monthByName !== null) {
    const yearMatch = text.match(/\b(19|20)\d{2}\b/)

    if (yearMatch) {
      return {
        month: monthByName,
        year: Number(yearMatch[0])
      }
    }
  }

  return null
}

// Menghitung omzet per bulan berdasarkan data transaksi.
export function calculateMonthlyTurnover(spreadsheet, selectedYear) {
  const year = Number(selectedYear)

  if (!Number.isInteger(year) || year < 1900 || year > 2200) {
    throw new Error('Tahun pajak tidak valid.')
  }

  const rows = spreadsheet?.data

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('Data rekap omzet tidak ditemukan atau kosong.')
  }

  const columns = spreadsheet.columns?.length
    ? spreadsheet.columns
    : Object.keys(rows[0] || {})

  const dateColumn = findColumn(columns, [
    'tanggal transaksi',
    'tanggal penjualan',
    'tanggal',
    'tgl transaksi',
    'tgl penjualan',
    'tgl',
    'transaction date',
    'sales date',
    'date',
    'periode',
    'period',
    'bulan'
  ])

  const amountColumn = findColumn(columns, [
    'omzet bruto',
    'total omzet',
    'jumlah omzet',
    'nilai omzet',
    'omzet',
    'total penjualan',
    'jumlah penjualan',
    'nilai penjualan',
    'penjualan',
    'total pendapatan',
    'jumlah pendapatan',
    'pendapatan',
    'revenue',
    'turnover',
    'sales amount',
    'amount',
    'nominal'
  ])

  if (!dateColumn) {
    throw new Error(
      'Kolom tanggal atau periode tidak ditemukan. Pastikan file memiliki kolom tanggal transaksi atau bulan.'
    )
  }

  if (!amountColumn) {
    throw new Error(
      'Kolom omzet atau nominal penjualan tidak ditemukan. Periksa kembali nama kolom pada file.'
    )
  }

  const monthly = Array(12).fill(0)

  let validRows = 0
  let invalidRows = 0
  let otherYearRows = 0

  rows.forEach(row => {
    const parsedDate = parseDate(row[dateColumn])
    const amount = parseAmount(row[amountColumn])

    if (!parsedDate || amount === null || amount < 0) {
      invalidRows++
      return
    }

    if (parsedDate.year !== year) {
      otherYearRows++
      return
    }

    monthly[parsedDate.month] += amount
    validRows++
  })

  if (validRows === 0) {
    throw new Error(
      `Tidak ditemukan transaksi valid untuk tahun ${year}. Periksa format tanggal dan tahun pada file.`
    )
  }

  return {
    monthly: monthly.map(value => String(Math.round(value))),
    total: monthly.reduce((sum, value) => sum + value, 0),
    dateColumn,
    amountColumn,
    validRows,
    invalidRows,
    otherYearRows,
    selectedYear: year
  }
}

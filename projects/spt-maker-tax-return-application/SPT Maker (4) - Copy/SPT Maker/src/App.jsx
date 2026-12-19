
import { useState } from 'react'
import './App.css'
import { calculateMonthlyTurnover } from './utils/documentReader'

const months = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
]

const formatRupiah = value =>
  new Intl.NumberFormat('id-ID').format(Number(value) || 0)

const emptyRows = (count, keys) =>
  Array.from({ length: count }, () =>
    Object.fromEntries(keys.map(key => [key, '']))
  )

// Membersihkan input agar hanya berisi angka.
const onlyDigits = (value, maxLength = 16) =>
  String(value ?? '').replace(/[^0-9]/g, '').slice(0, maxLength)

const initialData = {
  year: '2025',
  npwp: '',
  name: '',
  business: '',
  klu: '',
  phone: '',
  status: 'KK',
  method: 'recording',
  correction: '0',
  taxScheme: 'unknown',
  finalEligibility: 'unknown',
  taxPaid: '',
  taxpayerType: 'individual',
  businessStartYear: '2020',
  ptkpStatus: 'TK/0',
  nppnNotified: 'unknown',
  monthly: Array(12).fill(''),
  normPercent: '',
  businessNet: '',
  businessCosts: '',
  otherJobIncome: '',
  otherJobCost: '',
  otherDomestic: '',
  foreignIncome: '',
  zakat: '',
  lossCarry: '',
  finalRows: emptyRows(16, ['gross', 'tax']),
  nonTaxRows: emptyRows(6, ['gross']),
  withholding: emptyRows(3, ['name', 'npwp', 'number', 'date', 'type', 'amount']),
  pph25: '',
  assets: emptyRows(3, ['code', 'name', 'year', 'cost', 'description']),
  debts: emptyRows(3, ['code', 'lender', 'address', 'year', 'amount']),
  family: emptyRows(3, ['name', 'nik', 'relation', 'job'])
}

const finalTypes = [
  'Bunga deposito/tabungan/SBI/surat berharga negara',
  'Bunga/diskonto obligasi',
  'Penjualan saham di bursa efek',
  'Hadiah undian',
  'Pesangon/THT/pensiun dibayar sekaligus',
  'Honorarium atas beban APBN/APBD',
  'Pengalihan hak atas tanah/bangunan',
  'Bangunan dalam skema bangun guna serah',
  'Sewa tanah dan/atau bangunan',
  'Usaha jasa konstruksi',
  'Penyalur/dealer/agen produk BBM',
  'Bunga simpanan koperasi',
  'Transaksi derivatif',
  'Dividen',
  'Penghasilan isteri dari satu pemberi kerja',
  'Penghasilan lain yang dikenakan PPh Final (termasuk rincian UMKM)'
]

const nonTaxTypes = [
  'Bantuan/sumbangan/hibah',
  'Warisan',
  'Bagian laba anggota CV/persekutuan/firma/kongsi',
  'Klaim asuransi kesehatan/kecelakaan/jiwa/beasiswa',
  'Beasiswa',
  'Penghasilan lain bukan objek pajak'
]

const steps = [
  'Data Diri',
  'Usaha & Omzet',
  'Perpajakan',
  'Harta & Keluarga',
  'Ringkasan'
]


const assetCodeOptions = [
  // Kas dan Setara Kas
  ['011', 'Uang tunai'],
  ['012', 'Tabungan'],
  ['013', 'Giro'],
  ['014', 'Deposito'],
  ['019', 'Setara kas lainnya'],
  // Piutang
  ['021', 'Piutang'],
  ['022', 'Piutang afiliasi (piutang kepada pihak yang mempunyai hubungan istimewa sebagaimana dimaksud dalam Pasal 18 ayat (4) Undang-Undang PPh)'],
  ['029', 'Piutang lainnya'],
  // Investasi
  ['031', 'Saham yang dibeli untuk dijual kembali'],
  ['032', 'Saham'],
  ['033', 'Obligasi perusahaan'],
  ['034', 'Obligasi pemerintah Indonesia (Obligasi Ritel Indonesia atau ORI, surat berharga syariah negara, dll)'],
  ['035', 'Surat utang lainnya'],
  ['036', 'Reksadana'],
  ['037', 'Instrumen derivatif (right, warrant, kontrak berjangka, opsi, dll)'],
  ['038', 'Penyertaan modal dalam perusahaan lain yang tidak atas saham meliputi penyertaan pada CV, Firma, dan sejenisnya'],
  ['039', 'Investasi lainnya'],
  // Alat Transportasi
  ['041', 'Sepeda'],
  ['042', 'Sepeda motor'],
  ['043', 'Mobil'],
  ['049', 'Alat transportasi lainnya'],
  // Harta Tidak Bergerak
  ['061', 'Tanah dan/atau bangunan untuk tempat tinggal'],
  ['062', 'Tanah dan/atau bangunan untuk usaha (toko, pabrik, gudang, dan sejenisnya)'],
  ['063', 'Tanah dan/atau bangunan untuk usaha (lahan pertanian, perkebunan, perikanan darat, dan sejenisnya)'],
  ['069', 'Harta tidak gerak lainnya'],
  // Harta Bergerak Lainnya
  ['051', 'Logam mulia (emas batangan, emas perhiasan, platina batangan, platina perhiasan, logam mulia lainnya)'],
  ['052', 'Batu mulia (intan, berlian, batu mulia lainnya)'],
  ['053', 'Barang-barang seni dan antik (barang-barang seni, barang-barang antik)'],
  ['054', 'Kapal pesiar, pesawat terbang, helikopter, jetski, peralatan olahraga khusus'],
  ['055', 'Peralatan elektronik, furnitur'],
  ['059', 'Harta bergerak lainnya']
]

const debtCodeOptions = [
  ['101', 'Utang bank/lembaga keuangan'],
  ['102', 'Utang kartu kredit'],
  ['103', 'Utang kepada pihak terafiliasi'],
  ['109', 'Utang lainnya']
]

const tabs = [
  ['induk', '1770 Induk'],
  ['i', 'Lampiran I'],
  ['ii', 'Lampiran II'],
  ['iii', 'Lampiran III'],
  ['iv', 'Lampiran IV']
]

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  placeholder = '',
  digitsOnly = false,
  maxLength,
  currency = false
}) {
  return (
    <label className="field">
      <span>{label}{required && <b> *</b>}</span>
      <input
        type={currency || digitsOnly ? 'text' : type}
        inputMode={currency || digitsOnly ? 'numeric' : undefined}
        pattern={currency || digitsOnly ? '[0-9]*' : undefined}
        maxLength={digitsOnly ? maxLength : undefined}
        value={
          currency
            ? (value === '' || value == null ? '' : `Rp${formatRupiah(value)}`)
            : (value ?? '')
        }
        placeholder={placeholder}
        onChange={event => {
          let newValue = event.target.value

          if (currency) {
            newValue = onlyDigits(newValue, 18)
          } else if (digitsOnly) {
            newValue = onlyDigits(newValue, maxLength || 16)
          }

          onChange(newValue)
        }}
      />
    </label>
  )
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  )
}

function DataTable({ headers, children }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {headers.map(header => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

export default function App() {
  const [data, setData] = useState(initialData)
  const [step, setStep] = useState(0)
  const [uploadedFiles, setUploadedFiles] = useState({})
  const [spreadsheetData, setSpreadsheetData] = useState({})
  const [omzetImportInfo, setOmzetImportInfo] = useState(null)
  const [showHome, setShowHome] = useState(true)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [activeSheet, setActiveSheet] = useState('induk')
  const [printAll, setPrintAll] = useState(false)

  // Data dummy untuk mempercepat pengujian seluruh alur formulir.
  const loadSampleData = () => {
    setData({
      ...initialData,
      year: '2025',
      npwp: '1234567890123456',
      name: 'Budi Santoso',
      business: 'Usaha Kuliner dan Katering',
      klu: '56101',
      phone: '081234567890',
      status: 'KK',
      method: 'recording',
      correction: '0',
      taxScheme: 'final',
      finalEligibility: 'yes',
      taxPaid: '0',
      taxpayerType: 'individual',
      businessStartYear: '2020',
      ptkpStatus: 'K/0',
      nppnNotified: 'no',
      monthly: ['12000000', '13500000', '12800000', '15000000', '14500000', '16000000', '15500000', '17000000', '16500000', '18000000', '19000000', '21000000'],
      normPercent: '',
      businessNet: '45000000',
      businessCosts: '85000000',
      otherJobIncome: '12000000',
      otherJobCost: '1000000',
      otherDomestic: '2500000',
      foreignIncome: '0',
      zakat: '500000',
      lossCarry: '0',
      finalRows: [
        { gross: '5000000', tax: '25000' },
        { gross: '3000000', tax: '15000' },
        ...emptyRows(14, ['gross', 'tax'])
      ],
      nonTaxRows: [
        { gross: '2000000' },
        ...emptyRows(5, ['gross'])
      ],
      withholding: [
        { name: 'PT Contoh Sejahtera', npwp: '9876543210987654', number: 'BPU-001/2025', date: '2025-06-15', type: 'PPh Pasal 21', amount: '350000' },
        { name: 'CV Mitra Usaha', npwp: '8765432109876543', number: 'BPU-002/2025', date: '2025-09-20', type: 'PPh Pasal 23', amount: '150000' },
        ...emptyRows(1, ['name', 'npwp', 'number', 'date', 'type', 'amount'])
      ],
      pph25: '0',
      assets: [
        { code: '012', name: 'Tabungan', year: '2021', cost: '25000000', description: 'Tabungan bank' },
        { code: '043', name: 'Mobil', year: '2022', cost: '180000000', description: 'Mobil pribadi' },
        { code: '061', name: 'Tanah dan/atau bangunan', year: '2020', cost: '300000000', description: 'Rumah tinggal' }
      ],
      debts: [
        { code: '101', lender: 'Utang bank/lembaga keuangan', address: 'Bank Contoh, Jakarta', year: '2022', amount: '75000000' },
        ...emptyRows(2, ['code', 'lender', 'address', 'year', 'amount'])
      ],
      family: [
        { name: 'Siti Aminah', nik: '3201010101900001', relation: 'Istri', job: 'Ibu Rumah Tangga' },
        { name: 'Andi Santoso', nik: '3201010101150002', relation: 'Anak', job: 'Pelajar' },
        ...emptyRows(1, ['name', 'nik', 'relation', 'job'])
      ]
    })
    setUploadedFiles({})
    setSpreadsheetData({})
    setOmzetImportInfo(null)
    setStep(0)
    setShowHome(false)
    setError('')
    setConfirmed(false)
    setShowPreview(false)
    setActiveSheet('induk')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleFilesChange = (files, extractedData = {}) => {
  setUploadedFiles(files)
  setSpreadsheetData(extractedData)

  if (!extractedData.omzet) {
    setData(current => ({
      ...current,
      monthly: Array(12).fill('')
    }))

    setOmzetImportInfo(null)
    setError('')
    return
  }

  try {
    const result = calculateMonthlyTurnover(
      extractedData.omzet,
      data.year
    )

    setData(current => ({
      ...current,
      monthly: result.monthly
    }))

    setOmzetImportInfo(result)
    setError('')
    setConfirmed(false)
  } catch (err) {
    setData(current => ({
      ...current,
      monthly: Array(12).fill('')
    }))

    setOmzetImportInfo(null)
    setError(err.message)
  }
}

const update = (key, value) => {
  setData(current => ({ ...current, [key]: value }))

  if (key === 'year' && spreadsheetData.omzet) {
    try {
      const result = calculateMonthlyTurnover(
        spreadsheetData.omzet,
        value
      )

      setData(current => ({
        ...current,
        monthly: result.monthly
      }))

      setOmzetImportInfo(result)
      setError('')
    } catch (err) {
      setData(current => ({
        ...current,
        monthly: Array(12).fill('')
      }))

      setOmzetImportInfo(null)
      setError(err.message)
    }
  } else {
    setError('')
  }

  setConfirmed(false)
}

  const updateRow = (key, index, field, value) => {
    setData(current => ({
      ...current,
      [key]: current[key].map((row, rowIndex) =>
        rowIndex === index
          ? { ...row, [field]: value }
          : row
      )
    }))
    setError('')
    setConfirmed(false)
  }

  const addRow = (key, keys) => {
    setData(current => ({ ...current, [key]: [...current[key], Object.fromEntries(keys.map(field => [field, '']))] }))
    setConfirmed(false)
  }

  const insertRowAfter = (key, index, keys) => {
    setData(current => {
      const rows = [...current[key]]
      rows.splice(index + 1, 0, Object.fromEntries(keys.map(field => [field, ''])))
      return { ...current, [key]: rows }
    })
    setConfirmed(false)
  }

  const RowActions = ({ section, index, fields }) => (
    <details className="row-actions">
      <summary aria-label="Aksi baris" title="Aksi">⋮</summary>
      <div className="row-actions-menu">
        <button type="button" onClick={event => { insertRowAfter(section, index, fields); event.currentTarget.closest('details').open = false }}>
          <span>＋</span> Tambah baris
        </button>
        <button type="button" className="danger" onClick={event => { removeRow(section, index); event.currentTarget.closest('details').open = false }}>
          <span>×</span> Hapus baris
        </button>
      </div>
    </details>
  )

  const removeRow = (key, index) => {
    setData(current => ({ ...current, [key]: current[key].filter((_, rowIndex) => rowIndex !== index) }))
    setConfirmed(false)
  }

  const setPrintDocumentTitle = (allSheets = false) => {
    const previousTitle = document.title
    const safeName = (data.name || 'Wajib_Pajak').replace(/[^a-zA-Z0-9_-]+/g, '_')
    document.title = `${allSheets ? 'SPT_1770_Seluruh_Lembar' : `SPT_1770_${activeSheet.toUpperCase()}`}_${data.year}_${safeName}`
    window.onafterprint = () => {
      document.title = previousTitle
      setPrintAll(false)
      window.onafterprint = null
    }
  }

  const handlePrint = () => {
    setPrintAll(false)
    setPrintDocumentTitle(false)
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
  }

  const handlePrintAll = () => {
    setPrintAll(true)
    setPrintDocumentTitle(true)
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()))
  }

  const updateMonthly = (index, value) => {
    setData(current => ({
      ...current,
      monthly: current.monthly.map((item, i) =>
        i === index ? value : item
      )
    }))
    setError('')
    setConfirmed(false)
  }

  const total = rows =>
    rows.reduce(
      (sum, row) =>
        sum + (Number(row.amount ?? row.gross ?? row.cost) || 0),
      0
    )

  const turnover = data.monthly.reduce(
    (sum, value) => sum + (Number(value) || 0),
    0
  )

  const assetTotal = total(data.assets)
  const debtTotal = total(data.debts)

  const finalGrossTotal = total(
    data.finalRows.map(row => ({ gross: row.gross }))
  )

  const finalTaxTotal = total(
    data.finalRows.map(row => ({ amount: row.tax }))
  )

  const nonTaxTotal = total(
    data.nonTaxRows.map(row => ({ gross: row.gross }))
  )

  const withholdingTotal = total(data.withholding)

  // Menghitung bagian omzet yang melewati batas Rp500 juta secara kumulatif.
  let cumulativeTurnover = 0
  let finalTaxBase = 0

  const monthlyFinalTax = data.monthly.map(value => {
    const monthlyTurnover = Number(value) || 0
    const before = cumulativeTurnover

    cumulativeTurnover += monthlyTurnover

    const taxablePart =
      Math.max(0, cumulativeTurnover - 500000000) -
      Math.max(0, before - 500000000)

    finalTaxBase += taxablePart

    return taxablePart * 0.005
  })

  const estimatedFinalTax = finalTaxBase * 0.005

  const finalCalculationStatus =
    data.finalEligibility === 'yes'
      ? 'Kelayakan dikonfirmasi pengguna; tetap perlu verifikasi'
      : data.finalEligibility === 'no'
        ? 'Tidak dihitung sebagai kewajiban final karena pengguna menyatakan tidak memenuhi syarat'
        : 'Belum dapat dipastikan karena kelayakan belum dikonfirmasi'

  const finalTaxPaid = Math.max(0, Number(data.taxPaid) || 0)
  const finalTaxBalance = estimatedFinalTax - finalTaxPaid

  const ptkpMap = {
    'TK/0': 54000000,
    'TK/1': 58500000,
    'TK/2': 63000000,
    'TK/3': 67500000,
    'K/0': 58500000,
    'K/1': 63000000,
    'K/2': 67500000,
    'K/3': 72000000
  }

  const netBusinessForGeneral =
    data.method === 'recording'
      ? (
          data.normPercent !== ''
            ? turnover * (Number(data.normPercent) || 0) / 100
            : Number(data.businessNet) || 0
        )
      : Math.max(
          0,
          turnover - (Number(data.businessCosts) || 0)
        )

  const generalNetIncome = Math.max(
    0,
    netBusinessForGeneral +
    (Number(data.otherJobIncome) || 0) -
    (Number(data.otherJobCost) || 0) +
    (Number(data.otherDomestic) || 0) +
    (Number(data.foreignIncome) || 0) -
    (Number(data.zakat) || 0) -
    (Number(data.lossCarry) || 0)
  )

  const taxableIncome =
    Math.floor(
      Math.max(
        0,
        generalNetIncome - (ptkpMap[data.ptkpStatus] || 54000000)
      ) / 1000
    ) * 1000

  // Batas berikut merupakan lebar setiap lapisan tarif progresif.
  const progressiveTax = amount => {
    const brackets = [
      [60000000, 0.05],
      [190000000, 0.15],
      [250000000, 0.25],
      [4500000000, 0.30],
      [Infinity, 0.35]
    ]

    let remaining = Math.max(0, Number(amount) || 0)
    let tax = 0

    for (const [limit, rate] of brackets) {
      const slice = Math.min(remaining, limit)

      if (slice <= 0) break

      tax += slice * rate
      remaining -= slice
    }

    return tax
  }

  const estimatedGeneralTax = progressiveTax(taxableIncome)
  const generalCredits =
    withholdingTotal + (Number(data.pph25) || 0)

  const generalTaxBalance =
    estimatedGeneralTax - generalCredits

  const schemeIsFinal = data.taxScheme === 'final'
  const schemeIsGeneral = data.taxScheme === 'general'

  const validate = () => {
    if (step === 0) {
      if (!data.name.trim()) {
        return 'Nama wajib pajak harus diisi.'
      }

      if (!data.npwp.trim()) {
        return 'NPWP/NIK wajib diisi.'
      }

      if (!/^[0-9]{1,16}$/.test(data.npwp)) {
        return 'NPWP/NIK hanya boleh berisi angka dan maksimal 16 digit.'
      }

      if (!data.business.trim()) {
        return 'Jenis usaha wajib diisi.'
      }
    }

    if (step === 1) {
      if (
        data.monthly.some(value => String(value).trim() === '')
      ) {
        return 'Lengkapi omzet seluruh bulan. Isi 0 jika tidak ada omzet.'
      }

      if (
        data.monthly.some(value =>
          !Number.isFinite(Number(value)) || Number(value) < 0
        )
      ) {
        return 'Omzet harus berupa angka rupiah Rp0 atau lebih.'
      }
    }

    return ''
  }

  const nextStep = () => {
    const validationMessage = validate()

    if (validationMessage) {
      setError(validationMessage)
      return
    }

    setError('')
    setShowPreview(false)
    setStep(current => Math.min(current + 1, 4))

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const previousStep = () => {
    setError('')
    setShowPreview(false)
    setStep(current => Math.max(current - 1, 0))

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const documentHeader = (code, title, subtitle) => (
    <div className="tax-head">
      <div className="tax-brand">
        KEMENTERIAN KEUANGAN REPUBLIK INDONESIA<br />
        DIREKTORAT JENDERAL PAJAK
      </div>

      <div className="tax-heading">
        <strong className="tax-code">{code}</strong>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="year-box">
        TAHUN PAJAK<br />
        <strong>{data.year}</strong><br />
        <small>DRAFT / ACUAN 2016</small>
      </div>
    </div>
  )

  const identityBlock = (
    <div className="tax-identity">
      <div>
        <b>NPWP / NIK</b>
        <span>{data.npwp || '—'}</span>
      </div>
      <div>
        <b>NAMA WAJIB PAJAK</b>
        <span>{data.name || '—'}</span>
      </div>
    </div>
  )

  // BERANDA SPT MAKER
  if (showHome) {
    return (
      <div className="app home-app">
        <nav className="navbar home-navbar">
          <div className="brand"><span className="brand-icon">S</span><span>SPT Maker</span></div>
          <div className="nav-actions">
            <a href="#beranda" className="nav-link">Beranda</a>
            <a href="#panduan" className="nav-link">Panduan</a>
            <button type="button" className="sample-button" onClick={loadSampleData}>Muat Data Contoh</button>
          </div>
        </nav>
        <main className="home-main" id="beranda">
          <section className="home-hero">
            <div className="hero-copy">
              <div className="hero-label"><span className="label-dot"/> PENYUSUN DRAFT SPT TAHUNAN
              </div>
              <h1>Buat, Isi, dan Unduh<br/>SPT Tahunan Anda<br/><em>dengan Mudah & Cepat.</em></h1>
              <p>Susun draft SPT Tahunan secara digital melalui proses yang lebih terarah, praktis, dan nyaman.</p>
              <div className="hero-buttons">
                <button type="button" className="primary hero-start" onClick={() => { setShowHome(false); setStep(0); window.scrollTo({top:0,behavior:'smooth'}) }}>▶ &nbsp; Mulai Sekarang <span>→</span></button>
                <button type="button" className="secondary" onClick={loadSampleData}>Isi dengan Data Contoh</button>
              </div>
              <div className="hero-trust"><span>✓ Proses bertahap</span><span>✓ Data terorganisir</span><span>✓ Ekspor PDF</span></div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
              <div className="art-glow"/>
              <div className="art-document"><div className="doc-top"><span>SPT</span><b>2025</b></div><div className="doc-line wide"/><div className="doc-line"/><div className="doc-line short"/><div className="doc-check">✓</div><div className="doc-chart"><i/><i/><i/><i/><i/></div></div>
              <div className="art-shield">✓</div><div className="art-chip chip-one">▦</div><div className="art-chip chip-two">↗</div>
            </div>
          </section>
          <section className="home-benefits" id="panduan">
            <div className="benefit-heading"><span className="hero-label">PENGALAMAN PENGISIAN YANG LEBIH MUDAH</span><h2>Lima langkah sederhana menuju draft SPT Anda</h2><p>Lengkapi informasi secara berurutan. Anda dapat kembali ke tahap sebelumnya kapan saja.</p></div>
            <div className="benefit-grid">
              <article className="benefit-card"><span className="benefit-icon">01</span><h3>Data Diri</h3><p>Lengkapi identitas wajib pajak.</p></article>
              <article className="benefit-card"><span className="benefit-icon">02</span><h3>Usaha & Omzet</h3><p>Catat omzet dan penghasilan usaha.</p></article>
              <article className="benefit-card"><span className="benefit-icon">03</span><h3>Perpajakan</h3><p>Lengkapi informasi dan perhitungan pajak.</p></article>
              <article className="benefit-card"><span className="benefit-icon">04</span><h3>Harta, Utang & Keluarga</h3><p>Catat aset, kewajiban, dan keluarga.</p></article>
              <article className="benefit-card"><span className="benefit-icon">05</span><h3>Ringkasan</h3><p>Periksa dan simpan dokumen.</p></article>
            </div>
          </section>
        </main>
        <footer>SPT Maker — alat bantu penyusunan draft, bukan layanan resmi Direktorat Jenderal Pajak.</footer>
      </div>
    )
  }

  // HALAMAN FORMULIR SPT
  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">S</span> SPT Maker
        </div>

        <div className="nav-actions">
          <button type="button" className="nav-link" onClick={() => setShowHome(true)}>⌂ Kembali ke Beranda</button>
          <button type="button" className="sample-button" onClick={loadSampleData}>
            Muat Data Contoh
          </button>
        </div>
      </nav>

      <main className="workspace">
        <div className="page-title">
          <div className="hero-label">
            PENYUSUN DRAFT SPT TAHUNAN
          </div>

          <h1>Formulir 1770</h1>

          <p>
            Isi data secara bertahap untuk membuat draft SPT Tahunan.
          </p>
        </div>

        {/* NAVIGASI LIMA TAHAPAN */}
        <div className="steps">
          {steps.map((label, index) => (
            <button type="button" key={label}
              className={index === step ? 'current' : index < step ? 'done' : ''}
              onClick={() => { if (index <= step) { setStep(index); setError(''); setShowPreview(false) } }}
              disabled={index > step}>
              <b>{index < step ? '✓' : index + 1}</b><span>{label}</span>
            </button>
          ))}
        </div>

        <section className="entry-card">
          {error && (
            <div className="error" role="alert">
              {error}
            </div>
          )}

          {/* TAHAP 1: IDENTITAS */}
          {step === 0 && (
            <>
              <h2>Identitas Wajib Pajak</h2>

              <p className="muted">
                Data identitas yang akan dicantumkan pada setiap lembar.
              </p>

              <div className="field-grid">
                <Field
                  label="Tahun Pajak"
                  type="number"
                  value={data.year}
                  onChange={v => update('year', v)}
                />

                <Field
                  label="NPWP / NIK"
                  value={data.npwp}
                  onChange={v => update('npwp', onlyDigits(v, 16))}
                  required
                  digitsOnly
                  maxLength={16}
                  placeholder="Masukkan maksimal 16 digit"
                />

                <Field
                  label="Nama Wajib Pajak"
                  value={data.name}
                  onChange={v => update('name', v)}
                  required
                />

                <Field
                  label="Jenis Usaha / Pekerjaan Bebas"
                  value={data.business}
                  onChange={v => update('business', v)}
                  required
                />

                <Field
                  label="KLU (jika diketahui)"
                  value={data.klu}
                  onChange={v => update('klu', v)}
                />

                <Field
                  label="Nomor telepon"
                  value={data.phone}
                  onChange={v => update('phone', v)}
                />
              </div>

              <SelectField
                label="Status kewajiban perpajakan suami-isteri"
                value={data.status}
                onChange={v => update('status', v)}
                options={[
                  ['KK', 'KK - Kepala Keluarga'],
                  ['HB', 'HB - Hidup Berpisah'],
                  ['PH', 'PH - Pisah Harta'],
                  ['MT', 'MT - Memilih Terpisah']
                ]}
              />

              <SelectField
                label="Metode penghitungan"
                value={data.method}
                onChange={v => update('method', v)}
                options={[
                  ['recording', 'Pencatatan'],
                  ['bookkeeping', 'Pembukuan']
                ]}
              />

              <Field
                label="SPT Pembetulan ke-"
                type="number"
                value={data.correction}
                onChange={v => update('correction', v)}
              />
            </>
          )}

          {/* TAHAP 2: USAHA DAN OMZET */}
          {step === 1 && (
            <>
              <h2>Usaha & Omzet</h2>

              <p className="muted">
        Omzet dapat diisi otomatis dari file Rekap Omzet yang telah
        diunggah. Periksa kembali hasil pengelompokan sebelum melanjutkan.
        </p>

{omzetImportInfo && (
  <div className="hint">
    <b>✓ Omzet berhasil dibaca dari dokumen</b>
    <br />
    Kolom tanggal: {omzetImportInfo.dateColumn}
    <br />
    Kolom nominal: {omzetImportInfo.amountColumn}
    <br />
    Transaksi berhasil diproses: {omzetImportInfo.validRows}
    <br />
    {omzetImportInfo.invalidRows > 0 && (
      <>
        Baris yang dilewati karena data tidak valid: {omzetImportInfo.invalidRows}
        <br />
      </>
    )}
    Tahun pajak: {omzetImportInfo.selectedYear}
    <br />
    Periksa kembali nominal omzet setiap bulan sebelum melanjutkan.
  </div>
)}

              <div className="field-grid">
                {months.map((month, index) => (
                  <Field
                    key={month}
                    label={`Omzet ${month} (Rp)`}
                    value={data.monthly[index]}
                    onChange={value => updateMonthly(index, value)}
                    placeholder="Rp0"
                    currency
                    required
                  />
                ))}
              </div>

              <div className="summary-grid">
                <div>
                  <small>Total omzet setahun</small>
                  <b>Rp {formatRupiah(turnover)}</b>
                </div>
              </div>

              <Field
                label="Norma Penghitungan Penghasilan Neto (%) — opsional"
                type="number"
                value={data.normPercent}
                onChange={v => update('normPercent', v)}
              />

              <div className="hint">
                <b>
                  Petunjuk Norma Penghitungan Penghasilan Neto (NPPN)
                </b>
                <br />
                Isi persentase norma hanya jika kamu memang menggunakan
                NPPN dan memenuhi persyaratan yang berlaku. Besaran norma
                bergantung pada jenis kegiatan/KLU dan wilayah. Periksa
                persentase yang sesuai pada daftar norma DJP; jangan menebak
                atau mengisi 0,5% pada kolom ini. Jika menggunakan pembukuan
                atau skema PPh Final UMKM, kolom norma ini umumnya tidak
                digunakan untuk menghitung penghasilan neto dari usaha yang
                sama. Jika tidak menggunakan NPPN, biarkan kosong.
              </div>

              <Field
                label="Penghasilan neto usaha (Rp), jika telah dihitung"
                currency
                value={data.businessNet}
                onChange={v => update('businessNet', v)}
              />

              <div className="hint">
                <b>Petunjuk penghasilan neto usaha</b>
                <br />
                Isi jumlah penghasilan neto usaha selama satu tahun pajak
                jika sudah dihitung. Penghasilan neto bukan omzet: secara
                umum, nilainya diperoleh dari peredaran bruto dikurangi
                biaya usaha yang boleh menjadi pengurang, sesuai metode
                penghitungan dan ketentuan pajak yang digunakan. Jika belum
                menghitungnya atau belum yakin, biarkan kosong dahulu dan
                lakukan penghitungan/verifikasi sebelum menggunakan draft
                ini. Jangan menyalin total omzet ke kolom penghasilan neto.
              </div>

              <div className="hint">
                <b>Ketentuan pengisian omzet</b>
                <br />
                Nominal omzet akan diformat otomatis dalam rupiah saat
                diketik. Jika tidak ada omzet pada bulan tertentu, isi Rp0.
              </div>
            </>
          )}

          {/* TAHAP 3: PERPAJAKAN */}
          {step === 2 && (
            <>
              <h2>Informasi Perpajakan</h2>

              <p className="muted">
                Pilih skema yang sesuai kondisi usaha. Hasil di bawah
                merupakan estimasi dan perlu diverifikasi.
              </p>

              <SelectField
                label="Skema penghitungan pajak usaha"
                value={data.taxScheme}
                onChange={v => update('taxScheme', v)}
                options={[
                  ['unknown', 'Belum yakin — perlu pemeriksaan'],
                  ['final', 'PPh Final UMKM 0,5% (jika memenuhi syarat)'],
                  ['general', 'Tarif umum orang pribadi (pembukuan/NPPN)']
                ]}
              />

              <SelectField
                label="Status kelayakan PPh Final UMKM"
                value={data.finalEligibility}
                onChange={v => update('finalEligibility', v)}
                options={[
                  ['unknown', 'Belum mengetahui'],
                  ['yes', 'Saya telah memastikan memenuhi syarat'],
                  ['no', 'Tidak memenuhi syarat']
                ]}
              />

              <div className="field-grid">
                <Field
                  label="Tahun terdaftar / mulai menggunakan skema (cek masa fasilitas)"
                  type="number"
                  value={data.businessStartYear}
                  onChange={v => update('businessStartYear', v)}
                />

                <Field
                  label="PPh Final UMKM yang sudah dibayar/disetor (Rp)"
                  type="number"
                  value={data.taxPaid}
                  onChange={v => update('taxPaid', v)}
                />
              </div>

              <div className="hint">
                <b>Catatan kelayakan PPh Final</b>
                <br />
                Untuk orang pribadi, bagian omzet usaha sampai dengan
                Rp500 juta dalam satu tahun pajak tidak dikenai PPh Final
                0,5%; bagian di atasnya dapat dikenai tarif 0,5% jika wajib
                pajak dan penghasilannya memenuhi ketentuan. Fasilitas
                memiliki batas jangka waktu dan pengecualian. Sistem tidak
                menetapkan kelayakan hanya dari omzet atau tahun mulai usaha.
                Jika belum yakin, pilih “Belum mengetahui” dan minta
                pemeriksaan berdasarkan PP 55/2022 beserta aturan
                pelaksananya.
              </div>

              <div className="field-grid">
                <Field
                  label="Penghasilan bruto dari pekerjaan (Rp)"
                  type="number"
                  value={data.otherJobIncome}
                  onChange={v => update('otherJobIncome', v)}
                />

                <Field
                  label="Pengurang penghasilan pekerjaan (Rp)"
                  type="number"
                  value={data.otherJobCost}
                  onChange={v => update('otherJobCost', v)}
                />

                <Field
                  label="Penghasilan neto dalam negeri lainnya (Rp)"
                  currency
                  value={data.otherDomestic}
                  onChange={v => update('otherDomestic', v)}
                />

                <Field
                  label="Penghasilan neto luar negeri (Rp)"
                  currency
                  value={data.foreignIncome}
                  onChange={v => update('foreignIncome', v)}
                />

                <Field
                  label="Zakat/sumbangan keagamaan wajib (Rp)"
                  type="number"
                  value={data.zakat}
                  onChange={v => update('zakat', v)}
                />

                <Field
                  label="Kompensasi kerugian (Rp)"
                  type="number"
                  value={data.lossCarry}
                  onChange={v => update('lossCarry', v)}
                />
              </div>

              <h3>
                Lampiran III — Penghasilan yang dikenakan PPh Final
              </h3>

              <p className="muted">
                Isi dasar pengenaan/bruto dan PPh terutang sesuai bukti
                atau perhitungan.
              </p>

              <DataTable
                headers={[
                  'No.',
                  'Jenis penghasilan',
                  'Bruto (Rp)',
                  'PPh terutang (Rp)'
                ]}
              >
                {finalTypes.map((label, index) => (
                  <tr key={label}>
                    <td>{index + 1}</td>
                    <td>{label}</td>
                    <td>
                      <input
                        className="table-input"
                        type="number"
                        min="0"
                        value={data.finalRows[index].gross}
                        onChange={e =>
                          updateRow(
                            'finalRows',
                            index,
                            'gross',
                            e.target.value
                          )
                        }
                      />
                    </td>
                    <td>
                      <input
                        className="table-input"
                        type="number"
                        min="0"
                        value={data.finalRows[index].tax}
                        onChange={e =>
                          updateRow(
                            'finalRows',
                            index,
                            'tax',
                            e.target.value
                          )
                        }
                      />
                    </td>
                  </tr>
                ))}

                <tr className="total-row">
                  <td colSpan="2">Jumlah Bagian A</td>
                  <td>{formatRupiah(finalGrossTotal)}</td>
                  <td>{formatRupiah(finalTaxTotal)}</td>
                </tr>
              </DataTable>

              <h3>
                Lampiran III — Penghasilan bukan objek pajak
              </h3>

              <DataTable
                headers={['No.', 'Jenis penghasilan', 'Bruto (Rp)']}
              >
                {nonTaxTypes.map((label, index) => (
                  <tr key={label}>
                    <td>{index + 1}</td>
                    <td>{label}</td>
                    <td>
                      <input
                        className="table-input"
                        type="number"
                        min="0"
                        value={data.nonTaxRows[index].gross}
                        onChange={e =>
                          updateRow(
                            'nonTaxRows',
                            index,
                            'gross',
                            e.target.value
                          )
                        }
                      />
                    </td>
                  </tr>
                ))}

                <tr className="total-row">
                  <td colSpan="2">Jumlah Bagian B</td>
                  <td>{formatRupiah(nonTaxTotal)}</td>
                </tr>
              </DataTable>

              <h3>
                Lampiran II — Pemotongan/pemungutan PPh
              </h3>

              <DataTable
                headers={[
                  'No.',
                  'Nama pemotong',
                  'NPWP',
                  'Nomor bukti',
                  'Tanggal',
                  'Jenis PPh',
                  'Jumlah (Rp)'
                ]}
              >
                {data.withholding.map((row, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>

                    {[
                      'name',
                      'npwp',
                      'number',
                      'date',
                      'type',
                      'amount'
                    ].map(field => (
                      <td key={field}>
                        <input
                          className="table-input"
                          type={
                            field === 'date'
                              ? 'date'
                              : field === 'amount'
                                ? 'number'
                                : 'text'
                          }
                          inputMode={field === 'npwp' ? 'numeric' : undefined}
                          maxLength={field === 'npwp' ? 16 : undefined}
                          value={row[field]}
                          onChange={e => {
                            const value =
                              field === 'npwp'
                                ? onlyDigits(e.target.value, 16)
                                : e.target.value

                            updateRow(
                              'withholding',
                              index,
                              field,
                              value
                            )
                          }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}

                <tr className="total-row">
                  <td colSpan="6">Jumlah kredit pajak</td>
                  <td>{formatRupiah(withholdingTotal)}</td>
                </tr>
              </DataTable>

              <button
                type="button"
                className="secondary"
                onClick={() =>
                  setData(current => ({
                    ...current,
                    withholding: [
                      ...current.withholding,
                      { name: '', npwp: '', number: '', date: '', type: '', amount: '' }
                    ]
                  }))
                }
              >
                + Tambah baris Lampiran II
              </button>

              <SelectField
                label="Status pemberitahuan penggunaan NPPN"
                value={data.nppnNotified}
                onChange={v => update('nppnNotified', v)}
                options={[
                  ['unknown', 'Belum diperiksa'],
                  ['yes', 'Sudah menyampaikan pemberitahuan'],
                  ['no', 'Tidak / belum menyampaikan']
                ]}
              />

              <Field
                label="Biaya usaha setahun (khusus pembukuan, Rp)"
                type="number"
                value={data.businessCosts}
                onChange={v => update('businessCosts', v)}
              />

              <SelectField
                label="Status PTKP"
                value={data.ptkpStatus}
                onChange={v => update('ptkpStatus', v)}
                options={[
                  ['TK/0', 'TK/0'],
                  ['TK/1', 'TK/1'],
                  ['TK/2', 'TK/2'],
                  ['TK/3', 'TK/3'],
                  ['K/0', 'K/0'],
                  ['K/1', 'K/1'],
                  ['K/2', 'K/2'],
                  ['K/3', 'K/3']
                ]}
              />

              <Field
                label="Angsuran PPh Pasal 25 (Rp)"
                type="number"
                value={data.pph25}
                onChange={v => update('pph25', v)}
              />

              <div className="summary-grid">
                <div>
                  <small>Estimasi dasar omzet kena PPh Final</small>
                  <b>Rp {formatRupiah(finalTaxBase)}</b>
                </div>

                <div>
                  <small>Simulasi PPh Final 0,5%</small>
                  <b>Rp {formatRupiah(estimatedFinalTax)}</b>
                </div>

                <div>
                  <small>Estimasi neto skema umum</small>
                  <b>Rp {formatRupiah(generalNetIncome)}</b>
                </div>

                <div>
                  <small>Penghasilan kena pajak setelah PTKP</small>
                  <b>Rp {formatRupiah(taxableIncome)}</b>
                </div>

                <div>
                  <small>Estimasi PPh tarif umum progresif</small>
                  <b>Rp {formatRupiah(estimatedGeneralTax)}</b>
                </div>
              </div>

              <div className="hint">
                <b>Hasil simulasi otomatis</b>
                <br />
                Status PPh Final: {finalCalculationStatus}. Angka PPh Final
                hanya dapat dipakai bila skema final dipilih dan seluruh
                syarat kelayakan benar-benar terpenuhi. Perhitungan tarif
                umum di atas adalah estimasi sederhana berdasarkan data
                yang dimasukkan; perlakuan penghasilan final, penghasilan
                pasangan, biaya yang dapat dikurangkan, kompensasi rugi,
                kredit pajak, dan ketentuan khusus perlu ditelaah sebelum
                menjadi angka SPT.
              </div>
            </>
          )}

          {/* TAHAP 4: HARTA DAN UTANG */}
          {step === 3 && (
            <>
              <h2>Harta & Utang</h2>

              <p className="muted">
                Masukkan posisi harta dan kewajiban pada akhir tahun pajak.
              </p>

              <datalist id="asset-code-options">
                {assetCodeOptions.map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </datalist>
              <datalist id="debt-code-options">
                {debtCodeOptions.map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </datalist>

              <h3>Lampiran IV Bagian A — Harta</h3>
              <DataTable headers={['No.', 'Kode', 'Nama harta', 'Tahun perolehan', 'Harga perolehan (Rp)', 'Keterangan']}>
                {data.assets.map((row, index) => (
                  <tr key={`asset-${index}`}>
                    <td>{index + 1}</td>
                    <td><input className="table-input" list="asset-code-options" placeholder="Cari kode..." value={row.code} onChange={e => { const code=e.target.value; const selected=assetCodeOptions.find(item=>item[0]===code); updateRow('assets',index,'code',code); if(selected) updateRow('assets',index,'name',selected[1]) }} /></td>
                    <td><input className="table-input" value={row.name} placeholder="Nama harta otomatis" onChange={e=>updateRow('assets',index,'name',e.target.value)} /></td>
                    {['year','cost'].map(field=><td key={field}><input className="table-input" value={row[field]} type={field==='year'?'number':'text'} inputMode={field==='cost'?'numeric':undefined} onChange={e=>updateRow('assets',index,field,field==='cost'?onlyDigits(e.target.value,18):e.target.value)} /></td>)}
                    <td><div className="last-cell-actions"><input className="table-input" value={row.description} onChange={e=>updateRow('assets',index,'description',e.target.value)} /><RowActions section="assets" index={index} fields={['code','name','year','cost','description']} /></div></td>
                  </tr>
                ))}
                <tr className="total-row"><td colSpan="4">Jumlah harta</td><td>{formatRupiah(assetTotal)}</td><td /></tr>
              </DataTable>

              <h3>Lampiran IV Bagian B — Utang</h3>
              <DataTable headers={['No.','Kode','Pemberi pinjaman','Alamat','Tahun pinjaman','Jumlah (Rp)']}>
                {data.debts.map((row,index)=>(
                  <tr key={`debt-${index}`}>
                    <td>{index+1}</td>
                    <td><input className="table-input" list="debt-code-options" placeholder="Cari kode..." value={row.code} onChange={e=>{const code=e.target.value;const selected=debtCodeOptions.find(item=>item[0]===code);updateRow('debts',index,'code',code);if(selected)updateRow('debts',index,'lender',selected[1])}} /></td>
                    {['lender','address','year'].map(field=><td key={field}><input className="table-input" value={row[field]} type={field==='year'?'number':'text'} onChange={e=>updateRow('debts',index,field,e.target.value)} /></td>)}
                    <td><div className="last-cell-actions"><input className="table-input" value={row.amount} inputMode="numeric" onChange={e=>updateRow('debts',index,'amount',onlyDigits(e.target.value,18))} /><RowActions section="debts" index={index} fields={['code','lender','address','year','amount']} /></div></td>
                  </tr>
                ))}
                <tr className="total-row"><td colSpan="5">Jumlah utang</td><td>{formatRupiah(debtTotal)}</td></tr>
              </DataTable>

              <h3>Lampiran IV Bagian C — Susunan anggota keluarga</h3>
              <DataTable headers={['No.','Nama','NIK','Hubungan keluarga','Pekerjaan']}>
                {data.family.map((row,index)=>(
                  <tr key={`family-${index}`}>
                    <td>{index+1}</td>
                    {['name','nik','relation'].map(field=><td key={field}><input className="table-input" type="text" inputMode={field==='nik'?'numeric':undefined} maxLength={field==='nik'?16:undefined} value={row[field]} onChange={e=>updateRow('family',index,field,field==='nik'?onlyDigits(e.target.value,16):e.target.value)} /></td>)}
                    <td><div className="last-cell-actions"><input className="table-input" value={row.job} onChange={e=>updateRow('family',index,'job',e.target.value)} /><RowActions section="family" index={index} fields={['name','nik','relation','job']} /></div></td>
                  </tr>
                ))}
              </DataTable>
            </>
          )}

          {/* TAHAP 5: REVIEW */}
          {step === 4 && (
            <>
              <h2>Review Draft SPT 1770</h2>

              <p className="muted">
                Periksa data sebelum membuka pratinjau dokumen.
              </p>

              <div className="summary-grid">
                <div>
                  <small>Nama wajib pajak</small>
                  <b>{data.name}</b>
                </div>

                <div>
                  <small>NPWP / NIK</small>
                  <b>{data.npwp}</b>
                </div>

                <div>
                  <small>Tahun pajak</small>
                  <b>{data.year}</b>
                </div>

                <div>
                  <small>Omzet setahun</small>
                  <b>Rp {formatRupiah(turnover)}</b>
                </div>

                <div>
                  <small>Total harta</small>
                  <b>Rp {formatRupiah(assetTotal)}</b>
                </div>

                <div>
                  <small>Total utang</small>
                  <b>Rp {formatRupiah(debtTotal)}</b>
                </div>

                <div>
                  <small>Skema dipilih</small>
                  <b>
                    {schemeIsFinal
                      ? 'PPh Final UMKM'
                      : schemeIsGeneral
                        ? 'Tarif umum'
                        : 'Belum dipastikan'}
                  </b>
                </div>

                <div>
                  <small>Estimasi PPh Final</small>
                  <b>Rp {formatRupiah(estimatedFinalTax)}</b>
                </div>

                <div>
                  <small>Estimasi PPh tarif umum</small>
                  <b>Rp {formatRupiah(estimatedGeneralTax)}</b>
                </div>
              </div>

              <div className="hint">
                Draft ini menggunakan tahun pajak 2025 dan acuan visual
                Formulir 1770 Tahun 2016, bukan formulir resmi terkini.
                Perhitungan otomatis adalah estimasi awal, bukan penetapan
                pajak. Pastikan kelayakan PPh Final, masa fasilitas, KLU/NPPN,
                status PTKP, penghasilan keluarga, biaya fiskal, kredit pajak,
                serta aturan khusus telah diverifikasi sebelum digunakan.
              </div>

              <label className="confirm">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={e => setConfirmed(e.target.checked)}
                />
                Saya telah memeriksa data dan memahami bahwa dokumen ini
                hanya draft.
              </label>

              <button
                type="button"
                className="primary"
                disabled={!confirmed}
                onClick={() => {
                  setShowPreview(true)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Lihat pratinjau SPT
              </button>
            </>
          )}

          {/* TOMBOL NAVIGASI FORM */}
          <div className="form-actions">
            <button
              type="button"
              className="secondary"
              onClick={() => {
                if (step === 0) { setShowHome(true); setError(''); setShowPreview(false); window.scrollTo({top:0,behavior:'smooth'}) }
                else previousStep()
              }}
            >
              ← Kembali
            </button>

            {step < 4 && (
              <button
                type="button"
                className="primary"
                onClick={nextStep}
              >
                Simpan & Lanjutkan →
              </button>
            )}
          </div>
        </section>

        {/* AREA PRATINJAU SPT */}
        {showPreview && (
          <section className="preview-area">
            <div className="preview-title">
              <div>
                <div className="hero-label">
                  PRATINJAU DOKUMEN
                </div>

                <h2>Draft SPT Tahunan Formulir 1770</h2>
              </div>

              <div className="print-buttons">
                <button type="button" className="secondary" onClick={handlePrint}>
                  Cetak Lampiran Ini
                </button>
                <button type="button" className="primary" onClick={handlePrintAll}>
                  Cetak Semua Lembar
                </button>
              </div>
            </div>

            <div className="tabs">
              {tabs.map(([id, label]) => (
                <button
                  type="button"
                  key={id}
                  className={activeSheet === id ? 'selected' : ''}
                  onClick={() => setActiveSheet(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="paper">
              {/* 1770 INDUK */}
              {(printAll || activeSheet === 'induk') && (
                <div className="print-sheet">
                  {documentHeader(
                    '1770',
                    'SURAT PEMBERITAHUAN (SPT) TAHUNAN PPh WAJIB PAJAK ORANG PRIBADI',
                    'Untuk wajib pajak orang pribadi yang mempunyai penghasilan dari usaha/pekerjaan bebas dan/atau penghasilan lainnya'
                  )}

                  {identityBlock}

                  <h3>A. PENGHASILAN NETO</h3>

                  <DataTable
                    headers={['No.', 'Uraian', 'Rupiah']}
                  >
                    <tr>
                      <td>1</td>
                      <td>
                        Penghasilan neto dari usaha/pekerjaan bebas
                        (Lampiran I)
                      </td>
                      <td>{formatRupiah(data.businessNet)}</td>
                    </tr>

                    <tr>
                      <td>2</td>
                      <td>Penghasilan neto sehubungan dengan pekerjaan</td>
                      <td>
                        {formatRupiah(
                          Math.max(
                            0,
                            Number(data.otherJobIncome) -
                            Number(data.otherJobCost)
                          )
                        )}
                      </td>
                    </tr>

                    <tr>
                      <td>3</td>
                      <td>Penghasilan neto dalam negeri lainnya</td>
                      <td>{formatRupiah(data.otherDomestic)}</td>
                    </tr>

                    <tr>
                      <td>4</td>
                      <td>Penghasilan neto luar negeri</td>
                      <td>{formatRupiah(data.foreignIncome)}</td>
                    </tr>
                  </DataTable>

                  <h3>B. PENGHASILAN FINAL DAN BUKAN OBJEK PAJAK</h3>

                  <DataTable
                    headers={['Uraian', 'Jumlah (Rp)']}
                  >
                    <tr>
                      <td>Peredaran usaha yang dimasukkan pada rekap omzet</td>
                      <td>{formatRupiah(turnover)}</td>
                    </tr>

                    <tr>
                      <td>Penghasilan final — dasar pengenaan</td>
                      <td>{formatRupiah(finalGrossTotal)}</td>
                    </tr>

                    <tr>
                      <td>PPh final terutang yang diinput</td>
                      <td>{formatRupiah(finalTaxTotal)}</td>
                    </tr>

                    <tr>
                      <td>Penghasilan bukan objek pajak</td>
                      <td>{formatRupiah(nonTaxTotal)}</td>
                    </tr>
                  </DataTable>

                  <h3>C. KREDIT PAJAK</h3>

                  <DataTable
                    headers={['Uraian', 'Jumlah (Rp)']}
                  >
                    <tr>
                      <td>PPh dipotong/dipungut pihak lain</td>
                      <td>{formatRupiah(withholdingTotal)}</td>
                    </tr>

                    <tr>
                      <td>Angsuran PPh Pasal 25</td>
                      <td>{formatRupiah(data.pph25)}</td>
                    </tr>

                    <tr>
                      <td>Estimasi PPh Final UMKM (jika memenuhi syarat)</td>
                      <td>{formatRupiah(estimatedFinalTax)}</td>
                    </tr>

                    <tr>
                      <td>Estimasi PPh tarif umum setelah PTKP</td>
                      <td>{formatRupiah(estimatedGeneralTax)}</td>
                    </tr>
                  </DataTable>

                  <p className="small-note">
                    Penghasilan kena pajak, PPh terutang, kurang/lebih bayar
                    dan angsuran tahun berikutnya belum dihitung otomatis.
                  </p>
                </div>
              )}

              {/* LAMPIRAN I */}
              {(printAll || activeSheet === 'i') && (
                <div className="print-sheet">
                  {documentHeader(
                    '1770-I',
                    'LAMPIRAN I — PENGHITUNGAN PENGHASILAN NETO DALAM NEGERI',
                    'Rincian penghasilan neto dari usaha/pekerjaan bebas dan penghasilan lainnya'
                  )}

                  {identityBlock}

                  <h3>BAGIAN B — PENCATATAN</h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Jenis usaha',
                      'Peredaran usaha (Rp)',
                      'Norma (%)',
                      'Penghasilan neto (Rp)'
                    ]}
                  >
                    <tr>
                      <td>1</td>
                      <td>{data.business}</td>
                      <td>{formatRupiah(turnover)}</td>
                      <td>{data.normPercent || '—'}</td>
                      <td>{formatRupiah(data.businessNet)}</td>
                    </tr>

                    <tr className="total-row">
                      <td colSpan="2">Jumlah</td>
                      <td>{formatRupiah(turnover)}</td>
                      <td />
                      <td>{formatRupiah(data.businessNet)}</td>
                    </tr>
                  </DataTable>

                  <h3>
                    BAGIAN C — PENGHASILAN SEHUBUNGAN DENGAN PEKERJAAN
                  </h3>

                  <DataTable
                    headers={[
                      'Penghasilan bruto',
                      'Pengurang',
                      'Penghasilan neto'
                    ]}
                  >
                    <tr>
                      <td>{formatRupiah(data.otherJobIncome)}</td>
                      <td>{formatRupiah(data.otherJobCost)}</td>
                      <td>
                        {formatRupiah(
                          Math.max(
                            0,
                            Number(data.otherJobIncome) -
                            Number(data.otherJobCost)
                          )
                        )}
                      </td>
                    </tr>
                  </DataTable>

                  <h3>
                    BAGIAN D — PENGHASILAN DALAM NEGERI LAINNYA
                  </h3>

                  <p>
                    Penghasilan neto: Rp {formatRupiah(data.otherDomestic)}
                  </p>
                </div>
              )}

              {/* LAMPIRAN II */}
              {(printAll || activeSheet === 'ii') && (
                <div className="print-sheet">
                  {documentHeader(
                    '1770-II',
                    'LAMPIRAN II — DAFTAR PEMOTONGAN / PEMUNGUTAN PPh',
                    'Rincian bukti pemotongan dan/atau pemungutan pajak penghasilan'
                  )}

                  {identityBlock}

                  <DataTable
                    headers={[
                      'No.',
                      'Nama pemotong',
                      'NPWP',
                      'Nomor bukti',
                      'Tanggal',
                      'Jenis PPh',
                      'Jumlah (Rp)'
                    ]}
                  >
                    {data.withholding
                      .filter(row => row.name || row.amount || row.number)
                      .map((row, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{row.name}</td>
                          <td>{row.npwp}</td>
                          <td>{row.number}</td>
                          <td>{row.date}</td>
                          <td>{row.type}</td>
                          <td>{formatRupiah(row.amount)}</td>
                        </tr>
                      ))}

                    <tr className="total-row">
                      <td colSpan="6">Jumlah</td>
                      <td>{formatRupiah(withholdingTotal)}</td>
                    </tr>
                  </DataTable>
                </div>
              )}

              {/* LAMPIRAN III */}
              {(printAll || activeSheet === 'iii') && (
                <div className="print-sheet">
                  {documentHeader(
                    '1770-III',
                    'LAMPIRAN III — PENGHASILAN FINAL DAN BUKAN OBJEK PAJAK',
                    'Rincian penghasilan yang dikenakan PPh final dan penghasilan yang tidak termasuk objek pajak'
                  )}

                  {identityBlock}

                  <h3>
                    BAGIAN A — PENGHASILAN YANG DIKENAKAN PPh FINAL
                  </h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Jenis penghasilan',
                      'Dasar pengenaan/bruto (Rp)',
                      'PPh terutang (Rp)'
                    ]}
                  >
                    {finalTypes.map((label, index) => (
                      <tr key={label}>
                        <td>{index + 1}</td>
                        <td>{label}</td>
                        <td>
                          {formatRupiah(data.finalRows[index].gross)}
                        </td>
                        <td>
                          {formatRupiah(data.finalRows[index].tax)}
                        </td>
                      </tr>
                    ))}

                    <tr className="total-row">
                      <td colSpan="2">Jumlah Bagian A</td>
                      <td>{formatRupiah(finalGrossTotal)}</td>
                      <td>{formatRupiah(finalTaxTotal)}</td>
                    </tr>
                  </DataTable>

                  <h3>
                    BAGIAN B — PENGHASILAN YANG TIDAK TERMASUK OBJEK PAJAK
                  </h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Jenis penghasilan',
                      'Penghasilan bruto (Rp)'
                    ]}
                  >
                    {nonTaxTypes.map((label, index) => (
                      <tr key={label}>
                        <td>{index + 1}</td>
                        <td>{label}</td>
                        <td>
                          {formatRupiah(data.nonTaxRows[index].gross)}
                        </td>
                      </tr>
                    ))}

                    <tr className="total-row">
                      <td colSpan="2">Jumlah Bagian B</td>
                      <td>{formatRupiah(nonTaxTotal)}</td>
                    </tr>
                  </DataTable>
                </div>
              )}

              {/* LAMPIRAN IV */}
              {(printAll || activeSheet === 'iv') && (
                <div className="print-sheet">
                  {documentHeader(
                    '1770-IV',
                    'LAMPIRAN IV — HARTA, KEWAJIBAN/UTANG DAN SUSUNAN KELUARGA',
                    'Rincian posisi harta dan kewajiban pada akhir tahun pajak'
                  )}

                  {identityBlock}

                  <h3>BAGIAN A — HARTA PADA AKHIR TAHUN</h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Kode',
                      'Nama harta',
                      'Tahun perolehan',
                      'Harga perolehan (Rp)',
                      'Keterangan'
                    ]}
                  >
                    {data.assets
                      .filter(row => row.name || row.cost)
                      .map((row, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{row.code}</td>
                          <td>{row.name}</td>
                          <td>{row.year}</td>
                          <td>{formatRupiah(row.cost)}</td>
                          <td>{row.description}</td>
                        </tr>
                      ))}

                    <tr className="total-row">
                      <td colSpan="4">Jumlah harta</td>
                      <td>{formatRupiah(assetTotal)}</td>
                      <td />
                    </tr>
                  </DataTable>

                  <h3>
                    BAGIAN B — KEWAJIBAN/UTANG PADA AKHIR TAHUN
                  </h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Kode',
                      'Pemberi pinjaman',
                      'Alamat',
                      'Tahun pinjaman',
                      'Jumlah (Rp)'
                    ]}
                  >
                    {data.debts
                      .filter(row => row.lender || row.amount)
                      .map((row, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{row.code}</td>
                          <td>{row.lender}</td>
                          <td>{row.address}</td>
                          <td>{row.year}</td>
                          <td>{formatRupiah(row.amount)}</td>
                        </tr>
                      ))}

                    <tr className="total-row">
                      <td colSpan="5">Jumlah utang</td>
                      <td>{formatRupiah(debtTotal)}</td>
                    </tr>
                  </DataTable>

                  <h3>BAGIAN C — SUSUNAN ANGGOTA KELUARGA</h3>

                  <DataTable
                    headers={[
                      'No.',
                      'Nama',
                      'NIK',
                      'Hubungan keluarga',
                      'Pekerjaan'
                    ]}
                  >
                    {data.family
                      .filter(row => row.name)
                      .map((row, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{row.name}</td>
                          <td>{row.nik}</td>
                          <td>{row.relation}</td>
                          <td>{row.job}</td>
                        </tr>
                      ))}
                  </DataTable>
                </div>
              )}

              <div className="watermark">
                DRAFT — BUKAN FORMULIR RESMI TERKINI
              </div>

              <div className="paper-foot">
                Acuan visual Formulir 1770 Tahun 2016. Dokumen ini
                merupakan draft simulasi dan bukan formulir resmi DJP terkini.
              </div>
            </div>
          </section>
        )}
      </main>

      <footer>
        SPT Maker — alat bantu penyusunan draft, bukan layanan resmi
        Direktorat Jenderal Pajak.
      </footer>
    </div>
  )
}

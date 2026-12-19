
import { useState } from 'react'
import './DocumentUpload.css'
import { readSpreadsheet } from '../utils/documentReader'

const documents = [
  {
    id: 'pph',
    number: '01',
    title: 'Bukti Bayar PPh Final',
    description: 'Unggah bukti pembayaran PPh Final apabila ada atau relevan dengan kondisi perpajakan Anda.',
    format: 'PDF',
    accept: '.pdf',
    type: 'pdf',
  },
  {
    id: 'potong',
    number: '02',
    title: 'Bukti Potong Pajak',
    description: 'Unggah bukti pemotongan atau pemungutan pajak dari pihak lain, jika ada.',
    format: 'PDF',
    accept: '.pdf',
    type: 'pdf',
  },
]
function DocumentIcon({ type }) {
  return (
    <div className={`du-file-icon ${type}`}>
      {type === 'pdf' ? (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M7 3.75h7l4.25 4.5v12A1.75 1.75 0 0 1 16.5 22h-9A1.75 1.75 0 0 1 5.75 20.25v-14A2.5 2.5 0 0 1 7 3.75Z" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M14 4v5h4" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M8.5 14.5h7M8.5 17.5h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="4" y="3.5" width="16" height="17" rx="2" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M4.5 9h15M10 9v11M15 9v11M4.5 14h15" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
      )}
    </div>
  )
}

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 14.5v3.75A1.75 1.75 0 0 0 6.75 20h10.5A1.75 1.75 0 0 0 19 18.25V14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

export default function DocumentUpload({ onFilesChange }) {
  const [files, setFiles] = useState({})
  const [errors, setErrors] = useState({})
  const [extractedData, setExtractedData] = useState({})
  const [reading, setReading] = useState({})

  const notifyParent = (updatedFiles, updatedExtracted) => {
    // File mentah dan hasil pembacaan dikirim ke App.jsx.
    onFilesChange?.(updatedFiles, updatedExtracted)
  }

  const handleFileChange = async (id, file) => {
    if (!file) return

    const document = documents.find((item) => item.id === id)

    if (!document) return

    const extension = file.name.split('.').pop().toLowerCase()

    const allowedExtensions = document.accept
      .split(',')
      .map((item) => item.replace('.', '').toLowerCase())

    if (!allowedExtensions.includes(extension)) {
      setErrors((prev) => ({
        ...prev,
        [id]: 'Format file tidak sesuai.',
      }))
      return
    }

    if (file.size > 15 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        [id]: 'Ukuran file maksimal 15 MB.',
      }))
      return
    }

    setErrors((prev) => ({ ...prev, [id]: '' }))

    if (document.type === 'spreadsheet') {
      try {
        setReading((prev) => ({ ...prev, [id]: true }))

        const result = await readSpreadsheet(file)

        const updatedFiles = {
          ...files,
          [id]: file,
        }

        const updatedExtracted = {
          ...extractedData,
          [id]: result,
        }

        setFiles(updatedFiles)
        setExtractedData(updatedExtracted)

        notifyParent(updatedFiles, updatedExtracted)
      } catch (error) {
        setErrors((prev) => ({
          ...prev,
          [id]: error.message || 'Gagal membaca file.',
        }))
      } finally {
        setReading((prev) => ({ ...prev, [id]: false }))
      }
    } else {
      const updatedFiles = {
        ...files,
        [id]: file,
      }

      setFiles(updatedFiles)
      notifyParent(updatedFiles, extractedData)
    }
  }

  const removeFile = (id) => {
    const updatedFiles = { ...files }
    const updatedExtracted = { ...extractedData }

    delete updatedFiles[id]
    delete updatedExtracted[id]

    setFiles(updatedFiles)
    setExtractedData(updatedExtracted)

    setErrors((prev) => ({
      ...prev,
      [id]: '',
    }))

    notifyParent(updatedFiles, updatedExtracted)
  }

  const uploadedCount = Object.keys(files).length

  return (
    <section className="du-container">
      <div className="du-heading">
        <div>
          <div className="du-eyebrow">PERSIAPAN DOKUMEN</div>
          <h2>Dokumen Pendukung SPT</h2>
          <p>
            Lengkapi dokumen berikut sebagai sumber informasi untuk
            penyusunan draft SPT Tahunan Anda.
          </p>
        </div>

        <div className="du-progress">
          <div className="du-progress-top">
            <span>Kelengkapan dokumen</span>
            <strong>{uploadedCount}/{documents.length}</strong>
          </div>

          <div className="du-progress-track">
            <div
              className="du-progress-fill"
              style={{ width: `${(uploadedCount / documents.length) * 100}%` }}
            />
          </div>

          <span className="du-progress-caption">
            {uploadedCount === documents.length
              ? 'Seluruh dokumen telah dipilih'
              : `${documents.length - uploadedCount} dokumen belum diunggah`}
          </span>
        </div>
      </div>

      <div className="du-info">
        <div className="du-info-icon">i</div>
        <div>
          <strong>Persiapkan dokumen Anda</strong>
          <p>
            Pastikan file sesuai dengan jenis dokumen.
            Lampirkan hanya bukti yang relevan. Ukuran maksimal setiap file adalah 15 MB.
          </p>
        </div>
      </div>

      <div className="du-section-heading">
        <div>
          <h3>Daftar dokumen</h3>
          <p>Dokumen pendukung yang dapat dilampirkan sesuai kebutuhan.</p>
        </div>
        <span className="du-required">Dokumen pendukung</span>
      </div>

      <div className="du-grid">
        {documents.map((doc) => {
          const file = files[doc.id]

          return (
            <article
              className={`du-card ${file ? 'is-uploaded' : ''}`}
              key={doc.id}
            >
              <div className="du-card-top">
                <DocumentIcon type={doc.type} />
                <span className="du-number">
                  DOKUMEN {doc.number}
                </span>

                {file && (
                  <span className="du-status">
                    <span className="du-status-dot" />
                    Terpilih
                  </span>
                )}
              </div>

              <div className="du-card-content">
                <h4>{doc.title}</h4>
                <p>{doc.description}</p>
              </div>

              <div className="du-card-bottom">
                <div className="du-format">
                  <span>FORMAT</span>
                  <strong>{doc.format}</strong>
                </div>

                <label className="du-upload-button">
                  <UploadIcon />
                  {reading[doc.id]
                    ? 'Membaca...'
                    : file
                      ? 'Ganti file'
                      : 'Pilih file'}

                  <input
                    type="file"
                    accept={doc.accept}
                    disabled={reading[doc.id]}
                    onChange={(event) => {
                      handleFileChange(
                        doc.id,
                        event.target.files?.[0]
                      )
                      event.target.value = ''
                    }}
                  />
                </label>
              </div>

              {file && (
                <div className="du-selected-file">
                  <div className="du-selected-file-info">
                    <span className="du-check">✓</span>
                    <div>
                      <strong>{file.name}</strong>
                      <span>
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="du-remove"
                    onClick={() => removeFile(doc.id)}
                    aria-label={`Hapus ${doc.title}`}
                  >
                    ×
                  </button>
                </div>
              )}

              {errors[doc.id] && (
                <div className="du-error">
                  {errors[doc.id]}
                </div>
              )}
            </article>
          )
        })}
      </div>

      {Object.entries(extractedData).map(([id, result]) => {
        const document = documents.find((item) => item.id === id)
        const previewColumns = result.columns.slice(0, 5)

        return (
          <section className="du-preview" key={id}>
            <div className="du-preview-heading">
              <div>
                <span className="du-eyebrow">HASIL PEMBACAAN</span>
                <h3>{document?.title}</h3>
                <p>{result.fileName}</p>
              </div>

              <span className="du-preview-count">
                {result.totalRows} baris data
              </span>
            </div>

            <div className="du-preview-summary">
              <div>
                <span>Nama sheet</span>
                <strong>{result.sheetName}</strong>
              </div>
              <div>
                <span>Jumlah kolom</span>
                <strong>{result.columns.length}</strong>
              </div>
              <div>
                <span>Jumlah baris</span>
                <strong>{result.totalRows}</strong>
              </div>
            </div>

            <p className="du-table-label">
              Pratinjau maksimal 5 baris pertama
            </p>

            <div className="du-table-wrap">
              <table className="du-data-table">
                <thead>
                  <tr>
                    {previewColumns.map((column) => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {result.data.slice(0, 5).map((row, index) => (
                    <tr key={index}>
                      {previewColumns.map((column) => (
                        <td key={column}>
                          {String(row[column] ?? '') || '-'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {result.columns.length > 5 && (
              <p className="du-preview-hint">
                Hanya 5 kolom pertama yang ditampilkan pada pratinjau.
              </p>
            )}
          </section>
        )
      })}

      <div className="du-footer-note">
        <span className="du-lock">♢</span>
        <p>
          Dokumen digunakan sebagai bahan penyusunan draft SPT.
          Periksa kembali kebenaran dan kelengkapan informasi sebelum melanjutkan.
        </p>
      </div>
    </section>
  )
}

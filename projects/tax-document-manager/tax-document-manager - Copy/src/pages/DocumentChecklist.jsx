
import { useEffect, useState } from "react";

import {
  ClipboardCheck,
  FileText,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { getDocuments } from "../utils/documentStorage";

const checklistItems = [
  {
    id: 1,
    title: "Data Omzet Usaha",
    category: "Data Omzet",
    description:
      "Catatan omzet dan rekapitulasi pendapatan usaha.",
    examples: "Contoh: laporan penjualan harian atau bulanan.",
  },
  {
    id: 2,
    title: "Bukti Potong Pajak",
    category: "Bukti Potong",
    description:
      "Dokumen bukti pemotongan atau pemungutan pajak.",
    examples: "Contoh: bukti potong PPh.",
  },
  {
    id: 3,
    title: "Catatan Transaksi Usaha",
    category: "Transaksi Usaha",
    description:
      "Catatan transaksi yang berkaitan dengan kegiatan usaha.",
    examples: "Contoh: catatan pembelian dan pengeluaran usaha.",
  },
  {
    id: 4,
    title: "Data Harta dan Kewajiban",
    category: "Harta dan Kewajiban",
    description:
      "Informasi mengenai harta dan kewajiban yang dimiliki.",
    examples: "Contoh: daftar aset usaha dan catatan utang.",
  },
  {
    id: 5,
    title: "Dokumen Pendukung Lainnya",
    category: "Lainnya",
    description:
      "Dokumen perpajakan lain yang belum termasuk kategori di atas.",
    examples:
      "Contoh: bukti pembayaran pajak atau dokumen pendukung lainnya.",
  },
];

function DocumentChecklist() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDocuments = async () => {
    try {
      setLoading(true);
      setError("");

      const savedDocuments = await getDocuments();

      setDocuments(savedDocuments || []);
    } catch (err) {
      console.error("Gagal memuat checklist:", err);
      setError("Data dokumen gagal dimuat.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const checklistResults = checklistItems.map((item) => {
    const matchedDocuments = documents.filter(
      (doc) => doc.category === item.category
    );

    return {
      ...item,
      documentCount: matchedDocuments.length,
      matchedDocuments,
      available: matchedDocuments.length > 0,
    };
  });

  const availableCount = checklistResults.filter(
    (item) => item.available
  ).length;

  const totalCount = checklistResults.length;

  const progress = Math.round(
    (availableCount / totalCount) * 100
  );

  return (
    <div className="checklist-page">
      <div className="page-intro">
        <h2>Checklist Kelengkapan Dokumen</h2>
        <p>
          Pantau ketersediaan dokumen pendukung perpajakan
          usaha Anda dalam satu halaman.
        </p>
      </div>

      {error && (
        <div className="checklist-message">
          <AlertCircle size={18} />
          <span>{error}</span>

          <button onClick={loadDocuments}>
            Coba Lagi
          </button>
        </div>
      )}

      {loading ? (
        <div className="checklist-loading">
          <RefreshCw size={22} />
          <p>Memuat kelengkapan dokumen...</p>
        </div>
      ) : (
        <>
          <div className="checklist-summary">
            <div className="checklist-summary-icon">
              <ClipboardCheck size={27} />
            </div>

            <div className="checklist-summary-content">
              <h3>Ringkasan Kelengkapan Dokumen</h3>

              <p>
                {availableCount} dari {totalCount} kategori
                dokumen sudah memiliki file.
              </p>

              <div className="checklist-progress">
                <div
                  className="checklist-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span>{progress}% kategori tersedia</span>
            </div>
          </div>

          <div className="checklist-heading">
            <div>
              <h3>Daftar Dokumen Pendukung</h3>
              <p>
                Periksa kategori dokumen berikut dan lengkapi
                jika diperlukan.
              </p>
            </div>

            <button
              className="checklist-refresh"
              onClick={loadDocuments}
            >
              <RefreshCw size={16} />
              Perbarui
            </button>
          </div>

          <div className="checklist-list">
            {checklistResults.map((item) => (
              <div
                className="checklist-card"
                key={item.id}
              >
                <div className="checklist-card-icon">
                  <FileText size={22} />
                </div>

                <div className="checklist-card-content">
                  <div className="checklist-card-title">
                    <h4>{item.title}</h4>

                    <span
                      className={`checklist-status ${
                        item.available
                          ? "checklist-status-available"
                          : "checklist-status-missing"
                      }`}
                    >
                      {item.available
                        ? "Dokumen Tersedia"
                        : "Belum Tersedia"}
                    </span>
                  </div>

                  <p>{item.description}</p>

                  <span className="checklist-example">
                    {item.examples}
                  </span>

                  <div className="checklist-document-count">
                    {item.available ? (
                      <>
                        <CheckCircle size={15} />
                        {item.documentCount} file tersimpan
                      </>
                    ) : (
                      <>
                        <AlertCircle size={15} />
                        Belum ada file pada kategori ini
                      </>
                    )}
                  </div>

                  {item.matchedDocuments.length > 0 && (
                    <div className="checklist-file-list">
                      {item.matchedDocuments.map((doc) => (
                        <div key={doc.id}>
                          <FileText size={14} />
                          <span>{doc.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="checklist-note">
            <AlertCircle size={19} />

            <div>
              <strong>Catatan</strong>
              <p>
                Status tersedia menunjukkan bahwa sudah ada file
                yang diunggah pada kategori tersebut. Status ini
                belum memastikan bahwa isi dokumen lengkap atau
                benar. Periksa kembali dokumen sebelum digunakan
                untuk keperluan pelaporan pajak. Kebutuhan dokumen
                dapat berbeda sesuai kondisi wajib pajak.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default DocumentChecklist;

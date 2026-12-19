
import { useEffect, useState } from "react";

import {
  FileText,
  FolderCheck,
  Clock,
  AlertCircle,
  UploadCloud,
} from "lucide-react";

import StatCard from "../components/StatCard";
import DocumentTable from "../components/DocumentTable";
import { getDocuments } from "../utils/documentStorage";

function Dashboard({ onNavigate }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const savedDocuments = await getDocuments();

      setDocuments(savedDocuments || []);
    } catch (err) {
      console.error("Gagal mengambil data dashboard:", err);
      setError("Data dokumen gagal dimuat. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const totalDocuments = documents.length;

  const categorizedDocuments = documents.filter(
    (doc) => doc.category && doc.category.trim() !== ""
  ).length;

  const documentsToReview = documents.filter(
    (doc) => doc.status !== "Sudah Ditinjau"
  ).length;

  const unprocessedDocuments = documents.filter(
    (doc) => !doc.extractedData
  ).length;

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <div>
          <h2>Selamat Datang di Tax Document Manager</h2>
          <p>
            Kelola dokumen pendukung perpajakan usaha Anda
            dalam satu tempat.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => onNavigate("Upload Dokumen")}
        >
          <UploadCloud size={18} />
          Upload Dokumen
        </button>
      </div>

      {error && (
        <div className="library-message">
          <p>{error}</p>
          <button onClick={loadDashboardData}>
            Coba Lagi
          </button>
        </div>
      )}

      {loading ? (
        <div className="library-message">
          <p>Memuat data dashboard...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard
              title="Total Dokumen"
              value={totalDocuments}
              description="Seluruh dokumen tersimpan"
              icon={FileText}
              color="blue"
            />

            <StatCard
              title="Sudah Dikategorikan"
              value={categorizedDocuments}
              description="Dokumen telah dikelompokkan"
              icon={FolderCheck}
              color="green"
            />

            <StatCard
              title="Perlu Ditinjau"
              value={documentsToReview}
              description="Menunggu pemeriksaan dokumen"
              icon={Clock}
              color="orange"
            />

            <StatCard
              title="Belum Diproses"
              value={unprocessedDocuments}
              description="Belum memiliki hasil ekstraksi"
              icon={AlertCircle}
              color="red"
            />
          </div>

          <DocumentTable
            documents={documents}
            onNavigate={onNavigate}
          />
        </>
      )}
    </div>
  );
}

export default Dashboard;

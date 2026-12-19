
import { useEffect, useState } from "react";

import {
  History,
  UploadCloud,
  Eye,
  FileCheck,
  Edit,
  Trash2,
  RefreshCw,
  Clock,
  Trash,
} from "lucide-react";

import {
  getActivities,
  clearActivities,
} from "../utils/activityStorage";

function ActivityHistory() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadActivities = async () => {
    try {
      setLoading(true);

      const result = await getActivities();
      setActivities(result);
      setMessage("");
    } catch (error) {
      console.error("Gagal mengambil riwayat:", error);
      setMessage("Riwayat aktivitas gagal dimuat.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const handleClearHistory = async () => {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus seluruh riwayat aktivitas?"
    );

    if (!confirmed) return;

    try {
      await clearActivities();
      setActivities([]);
      setMessage("Seluruh riwayat aktivitas berhasil dihapus.");
    } catch (error) {
      console.error("Gagal menghapus riwayat:", error);
      setMessage("Riwayat aktivitas gagal dihapus.");
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case "upload":
        return <UploadCloud size={19} />;

      case "view":
        return <Eye size={19} />;

      case "review":
        return <FileCheck size={19} />;

      case "edit":
        return <Edit size={19} />;

      case "delete":
        return <Trash2 size={19} />;

      default:
        return <History size={19} />;
    }
  };

  const getActivityLabel = (type) => {
    const labels = {
      upload: "Upload Dokumen",
      view: "Melihat Dokumen",
      review: "Pemeriksaan Dokumen",
      edit: "Koreksi Data",
      delete: "Menghapus Dokumen",
    };

    return labels[type] || "Aktivitas";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="activity-page">
      <div className="page-intro">
        <div>
          <h2>Riwayat Aktivitas</h2>
          <p>
            Pantau seluruh aktivitas pengelolaan dokumen
            perpajakan Anda.
          </p>
        </div>

        <div className="activity-header-actions">
          <button
            className="secondary-button"
            onClick={loadActivities}
            disabled={loading}
          >
            <RefreshCw size={17} />
            Muat Ulang
          </button>

          <button
            className="delete-document-button"
            onClick={handleClearHistory}
            disabled={activities.length === 0}
          >
            <Trash size={17} />
            Hapus Riwayat
          </button>
        </div>
      </div>

      <div className="activity-summary">
        <div className="activity-summary-icon">
          <History size={24} />
        </div>

        <div>
          <p>Total Aktivitas</p>
          <h3>{activities.length}</h3>
          <span>Aktivitas yang tercatat dalam sistem</span>
        </div>
      </div>

      {message && (
        <div className="library-message">
          {message}
        </div>
      )}

      <div className="activity-card">
        <div className="activity-card-heading">
          <div>
            <h3>Daftar Aktivitas</h3>
            <p>Urutan aktivitas terbaru ditampilkan terlebih dahulu.</p>
          </div>
          <Clock size={21} />
        </div>

        {loading ? (
          <div className="library-empty">
            Memuat riwayat aktivitas...
          </div>
        ) : activities.length === 0 ? (
          <div className="library-empty">
            <History size={38} />
            <h3>Belum Ada Aktivitas</h3>
            <p>
              Aktivitas pengelolaan dokumen akan muncul
              di halaman ini setelah tercatat oleh sistem.
            </p>
          </div>
        ) : (
          <div className="activity-list">
            {activities.map((activity) => (
              <div
                className="activity-item"
                key={activity.id}
              >
                <div className="activity-icon">
                  {getActivityIcon(activity.type)}
                </div>

                <div className="activity-information">
                  <strong>
                    {getActivityLabel(activity.type)}
                  </strong>

                  <p>{activity.description}</p>

                  {activity.documentName && (
                    <span>
                      Dokumen: {activity.documentName}
                    </span>
                  )}

                  <small>
                    {formatDate(activity.createdAt)}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ActivityHistory;

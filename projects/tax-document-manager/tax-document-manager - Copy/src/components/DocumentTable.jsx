
import { FileText, FileSpreadsheet } from "lucide-react";

function formatDate(date) {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function DocumentTable({ documents = [], onNavigate }) {
  const recentDocuments = [...documents]
    .sort(
      (a, b) =>
        new Date(b.uploadDate || 0) -
        new Date(a.uploadDate || 0)
    )
    .slice(0, 5);

  return (
    <div className="table-container">
      <div className="table-heading">
        <div>
          <h3>Dokumen Terbaru</h3>
          <p>Daftar dokumen yang terakhir ditambahkan.</p>
        </div>

        <button
          className="view-all"
          onClick={() => onNavigate?.("Dokumen Saya")}
        >
          Lihat Semua
        </button>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Nama Dokumen</th>
              <th>Kategori</th>
              <th>Tanggal Upload</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentDocuments.length > 0 ? (
              recentDocuments.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <div className="document-name">
                      <div className="document-icon">
                        {doc.format?.toUpperCase() === "PDF" ? (
                          <FileText size={19} />
                        ) : (
                          <FileSpreadsheet size={19} />
                        )}
                      </div>

                      <div>
                        <strong>{doc.name}</strong>
                        <span>{doc.format || "Dokumen"}</span>
                      </div>
                    </div>
                  </td>

                  <td>{doc.category || "Belum Dikategorikan"}</td>

                  <td>{formatDate(doc.uploadDate)}</td>

                  <td>
                    <span
                      className={`status ${
                        doc.status === "Sudah Ditinjau"
                          ? "status-done"
                          : "status-review"
                      }`}
                    >
                      {doc.status || "Belum Ditinjau"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "30px" }}>
                  Belum ada dokumen yang tersimpan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DocumentTable;


import { useEffect, useMemo, useState } from "react";

import {
  FileText,
  FileSpreadsheet,
  Trash2,
  RefreshCw,
  FolderOpen,
  Eye,
  Download,
  X,
  CheckCircle,
  Pencil,
  Save,
  Search,
  FilterX,
  Edit3,
} from "lucide-react";

import {
  getDocuments,
  deleteDocument,
  updateDocument,
  saveExtractedData,
} from "../utils/documentStorage";

import { saveActivity } from "../utils/activityStorage";

import { readExcelFile } from "../utils/excelReader";
import { readCSVFile } from "../utils/csvReader";
import { readPDFFile } from "../utils/pdfReader";

const documentCategories = [
  "Data Omzet",
  "Bukti Potong",
  "Transaksi Usaha",
  "Harta dan Kewajiban",
  "Lainnya",
];

function DocumentLibrary() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [previewData, setPreviewData] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedStatus, setSelectedStatus] = useState("Semua");

  // State untuk edit informasi dokumen
  const [editingDocument, setEditingDocument] = useState(null);
  const [editName, setEditName] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [isUpdatingInfo, setIsUpdatingInfo] = useState(false);

  // Mengambil dokumen dari IndexedDB
  const loadDocuments = async () => {
    try {
      setLoading(true);

      const data = await getDocuments();
      setDocuments(data || []);
    } catch (error) {
      console.error("Gagal mengambil dokumen:", error);
      setMessage("Dokumen gagal dimuat. Silakan coba kembali.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  // Mengambil daftar kategori secara otomatis
  const categories = useMemo(() => {
    return [
      ...new Set(
        documents
          .map((doc) => doc.category)
          .filter((category) => category && category.trim() !== "")
      ),
    ].sort();
  }, [documents]);

  // Filter dokumen
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch = (doc.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "Semua"
          ? true
          : selectedCategory === "__uncategorized__"
            ? !doc.category
            : doc.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "Semua"
          ? true
          : selectedStatus === "Sudah Ditinjau"
            ? doc.status === "Sudah Ditinjau"
            : doc.status !== "Sudah Ditinjau";

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [documents, searchTerm, selectedCategory, selectedStatus]);

  const handleResetFilter = () => {
    setSearchTerm("");
    setSelectedCategory("Semua");
    setSelectedStatus("Semua");
  };

  // Membuka formulir edit informasi
  const handleOpenEdit = (doc) => {
    setEditingDocument(doc);
    setEditName(doc.name || "");
    setEditCategory(doc.category || "");
    setMessage("");
  };

  // Menutup formulir edit
  const handleCloseEdit = () => {
    if (isUpdatingInfo) return;

    setEditingDocument(null);
    setEditName("");
    setEditCategory("");
  };

  // Menyimpan perubahan nama dan kategori
  const handleSaveDocumentInfo = async (event) => {
    event.preventDefault();

    if (!editingDocument) return;

    const trimmedName = editName.trim();

    if (!trimmedName) {
      setMessage("Nama dokumen tidak boleh kosong.");
      return;
    }

    if (!editCategory) {
      setMessage("Silakan pilih kategori dokumen.");
      return;
    }

    try {
      setIsUpdatingInfo(true);
      setMessage("");

      await updateDocument(editingDocument.id, {
        name: trimmedName,
        category: editCategory,
      });

      await saveActivity({
        type: "edit",
        description: "Mengubah nama dan kategori dokumen.",
        documentId: editingDocument.id,
        documentName: trimmedName,
      });

      // Perbarui nama dokumen pada pratinjau jika sedang dibuka
      if (previewData?.documentId === editingDocument.id) {
        setPreviewData((previous) => ({
          ...previous,
          documentName: trimmedName,
        }));
      }

      setEditingDocument(null);
      setEditName("");
      setEditCategory("");

      await loadDocuments();

      setMessage("Informasi dokumen berhasil diperbarui.");
    } catch (error) {
      console.error("Gagal memperbarui informasi dokumen:", error);
      setMessage("Informasi dokumen gagal diperbarui.");
    } finally {
      setIsUpdatingInfo(false);
    }
  };

  // Membaca isi dokumen
  const handleView = async (doc) => {
    if (!doc.file) {
      setMessage("File dokumen tidak ditemukan.");
      return;
    }

    try {
      setMessage("");
      setPreviewData(null);
      setIsEditing(false);
      setEditedData([]);
      setPreviewLoading(true);

      let result;

      if (doc.format === "PDF") {
        result = await readPDFFile(doc.file);
      } else if (doc.format === "XLSX" || doc.format === "XLS") {
        result = await readExcelFile(doc.file);
      } else if (doc.format === "CSV") {
        result = await readCSVFile(doc.file);
      } else {
        setMessage("Format dokumen belum didukung.");
        return;
      }

      const savedData = doc.extractedData;
      const finalData = savedData?.data || result.data || [];

      setPreviewData({
        ...result,
        data: finalData,
        documentId: doc.id,
        documentName: doc.name,
        format: doc.format,
        status: doc.status,
        columns: savedData?.columns || result.columns || [],
        totalRows: finalData.length,
      });

      if (["XLSX", "XLS", "CSV"].includes(doc.format)) {
        setEditedData(finalData.map((row) => ({ ...row })));
      }

      await saveActivity({
        type: "view",
        description: "Membuka dan melihat isi dokumen.",
        documentId: doc.id,
        documentName: doc.name,
      });
    } catch (error) {
      console.error("Gagal membaca dokumen:", error);

      setMessage(
        "Dokumen gagal dibaca. Periksa kembali format dan isi file."
      );
    } finally {
      setPreviewLoading(false);
    }
  };

  // Mengubah isi sel tabel
  const handleCellChange = (rowIndex, column, value) => {
    setEditedData((previous) =>
      previous.map((row, index) =>
        index === rowIndex
          ? { ...row, [column]: value }
          : row
      )
    );
  };

  // Menyimpan hasil koreksi ekstraksi
  const handleSaveChanges = async () => {
    if (!previewData) return;

    try {
      setIsSaving(true);
      setMessage("");

      const extractedData = {
        columns: previewData.columns,
        data: editedData,
        totalRows: editedData.length,
      };

      await saveExtractedData(
        previewData.documentId,
        extractedData
      );

      await saveActivity({
        type: "edit",
        description: "Memperbaiki dan menyimpan hasil ekstraksi data.",
        documentId: previewData.documentId,
        documentName: previewData.documentName,
      });

      setPreviewData((previous) => ({
        ...previous,
        data: editedData,
        totalRows: editedData.length,
      }));

      setIsEditing(false);
      setMessage("Hasil koreksi berhasil disimpan.");
    } catch (error) {
      console.error("Gagal menyimpan hasil koreksi:", error);
      setMessage("Hasil koreksi gagal disimpan.");
    } finally {
      setIsSaving(false);
    }
  };

  // Membatalkan perubahan data
  const handleCancelEdit = () => {
    setEditedData(
      previewData.data.map((row) => ({ ...row }))
    );

    setIsEditing(false);
  };

  // Menandai dokumen sudah ditinjau
  const handleMarkReviewed = async () => {
    if (!previewData) return;

    try {
      await updateDocument(previewData.documentId, {
        status: "Sudah Ditinjau",
        reviewedAt: new Date().toISOString(),
      });

      await saveActivity({
        type: "review",
        description: "Menandai dokumen sebagai sudah ditinjau.",
        documentId: previewData.documentId,
        documentName: previewData.documentName,
      });

      setPreviewData((previous) => ({
        ...previous,
        status: "Sudah Ditinjau",
      }));

      await loadDocuments();

      setMessage("Dokumen berhasil ditandai sudah ditinjau.");
    } catch (error) {
      console.error("Gagal memperbarui status:", error);
      setMessage("Status dokumen gagal diperbarui.");
    }
  };

  // Mengunduh dokumen
  const handleDownload = (doc) => {
    if (!doc.file) {
      setMessage("File dokumen tidak ditemukan.");
      return;
    }

    const fileUrl = URL.createObjectURL(doc.file);
    const link = document.createElement("a");

    link.href = fileUrl;
    link.download = doc.name;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
  };

  // Menghapus dokumen
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus dokumen ini?"
    );

    if (!confirmed) return;

    try {
      const deletedDocument = documents.find(
        (doc) => doc.id === id
      );

      await deleteDocument(id);

      await saveActivity({
        type: "delete",
        description: "Menghapus dokumen dari penyimpanan.",
        documentId: id,
        documentName: deletedDocument?.name || "Dokumen",
      });

      if (previewData?.documentId === id) {
        setPreviewData(null);
        setIsEditing(false);
        setEditedData([]);
      }

      await loadDocuments();

      setMessage("Dokumen berhasil dihapus.");
    } catch (error) {
      console.error("Gagal menghapus dokumen:", error);
      setMessage("Dokumen gagal dihapus.");
    }
  };

  // Format ukuran file
  const formatSize = (size = 0) => {
    return size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Format tanggal upload
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const isSpreadsheet =
    previewData &&
    ["XLSX", "XLS", "CSV"].includes(previewData.format);

  return (
    <div className="library-page">
      <div className="page-intro">
        <h2>Dokumen Saya</h2>
        <p>
          Lihat dan kelola seluruh dokumen pendukung perpajakan
          yang telah disimpan.
        </p>
      </div>

      <div className="library-summary">
        <div className="library-summary-icon">
          <FolderOpen size={24} />
        </div>

        <div>
          <span>Total Dokumen Tersimpan</span>
          <h2>{documents.length} Dokumen</h2>
        </div>

        <button
          className="secondary-button"
          onClick={loadDocuments}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Perbarui
        </button>
      </div>

      {message && (
        <div className="library-message">
          {message}
        </div>
      )}

      {previewLoading && (
        <div className="library-card">
          <p>Sedang membaca isi dokumen...</p>
        </div>
      )}

      {previewData && (
        <div className="library-card preview-card">
          <div className="preview-heading">
            <div>
              <h3>Pratinjau Isi Dokumen</h3>
              <p>{previewData.documentName}</p>
            </div>

            <button
              className="preview-close-button"
              onClick={() => {
                setPreviewData(null);
                setIsEditing(false);
                setEditedData([]);
              }}
              title="Tutup pratinjau"
            >
              <X size={20} />
            </button>
          </div>

          <div className="preview-information">
            <span>Format: {previewData.format}</span>

            {previewData.format === "PDF" ? (
              <span>
                Jumlah halaman: {previewData.totalPages}
              </span>
            ) : (
              <span>
                Jumlah data: {previewData.totalRows} baris
              </span>
            )}

            <span>Status: {previewData.status}</span>
          </div>

          {previewData.format === "PDF" && (
            <div className="pdf-text-preview">
              {previewData.text ? (
                <pre>{previewData.text}</pre>
              ) : (
                <p>
                  Tidak ditemukan teks yang dapat dibaca.
                  Dokumen mungkin berupa hasil pemindaian gambar.
                </p>
              )}
            </div>
          )}

          {isSpreadsheet && (
            <>
              <div className="preview-toolbar">
                <div>
                  <strong>Data Hasil Ekstraksi</strong>
                  <p>
                    {isEditing
                      ? "Ubah isi sel yang ingin diperbaiki."
                      : "Periksa kembali kesesuaian data dokumen."}
                  </p>
                </div>

                {!isEditing ? (
                  <button
                    className="secondary-button"
                    onClick={() => setIsEditing(true)}
                  >
                    <Pencil size={17} />
                    Edit Data
                  </button>
                ) : (
                  <div className="edit-actions">
                    <button
                      className="secondary-button"
                      onClick={handleCancelEdit}
                      disabled={isSaving}
                    >
                      Batal
                    </button>

                    <button
                      className="primary-button"
                      onClick={handleSaveChanges}
                      disabled={isSaving}
                    >
                      <Save size={17} />
                      {isSaving ? "Menyimpan..." : "Simpan Koreksi"}
                    </button>
                  </div>
                )}
              </div>

              {previewData.columns.length === 0 ? (
                <div className="library-empty">
                  <p>
                    Dokumen belum memiliki data untuk ditampilkan.
                  </p>
                </div>
              ) : (
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        {previewData.columns.map((column, index) => (
                          <th key={index}>{column}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {(isEditing ? editedData : previewData.data)
                        .slice(0, 50)
                        .map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {previewData.columns.map((column, colIndex) => (
                              <td key={colIndex}>
                                {isEditing ? (
                                  <input
                                    className="edit-cell-input"
                                    type="text"
                                    value={row[column] ?? ""}
                                    onChange={(event) =>
                                      handleCellChange(
                                        rowIndex,
                                        column,
                                        event.target.value
                                      )
                                    }
                                  />
                                ) : (
                                  String(row[column] ?? "")
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}

              {previewData.data.length > 50 && (
                <p className="preview-note">
                  Hanya 50 baris pertama yang ditampilkan.
                  Seluruh data tetap disimpan.
                </p>
              )}
            </>
          )}

          <div className="review-action">
            <button
              className="primary-button"
              onClick={handleMarkReviewed}
              disabled={
                previewData.status === "Sudah Ditinjau" ||
                isEditing ||
                isSaving
              }
            >
              <CheckCircle size={18} />
              {previewData.status === "Sudah Ditinjau"
                ? "Dokumen Sudah Ditinjau"
                : "Tandai Sudah Ditinjau"}
            </button>
          </div>
        </div>
      )}

      {/* Daftar dokumen */}
      <div className="library-card">
        <div className="library-heading">
          <div>
            <h3>Daftar Dokumen</h3>
            <p>Dokumen yang tersimpan dalam sistem.</p>
          </div>
        </div>

        {/* Pencarian dan filter */}
        <div className="document-filter">
          <div className="document-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Cari nama dokumen..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            aria-label="Filter kategori"
          >
            <option value="Semua">Semua Kategori</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}

            <option value="__uncategorized__">
              Belum Dikategorikan
            </option>
          </select>

          <select
            value={selectedStatus}
            onChange={(event) => setSelectedStatus(event.target.value)}
            aria-label="Filter status"
          >
            <option value="Semua">Semua Status</option>
            <option value="Sudah Ditinjau">Sudah Ditinjau</option>
            <option value="Perlu Ditinjau">Perlu Ditinjau</option>
          </select>

          <button
            className="reset-filter-button"
            onClick={handleResetFilter}
            title="Reset pencarian dan filter"
          >
            <FilterX size={17} />
            Reset
          </button>
        </div>

        <div className="filter-result">
          Menampilkan {filteredDocuments.length} dari {documents.length} dokumen
        </div>

        {loading ? (
          <div className="library-empty">
            <p>Memuat dokumen...</p>
          </div>
        ) : documents.length === 0 ? (
          <div className="library-empty">
            <FolderOpen size={42} />
            <h3>Belum Ada Dokumen</h3>
            <p>
              Dokumen yang kamu unggah akan muncul di halaman ini.
            </p>
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="library-empty">
            <Search size={42} />
            <h3>Dokumen Tidak Ditemukan</h3>
            <p>
              Tidak ada dokumen yang sesuai dengan pencarian atau filter.
            </p>

            <button
              className="secondary-button"
              onClick={handleResetFilter}
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Nama Dokumen</th>
                  <th>Kategori</th>
                  <th>Tanggal Upload</th>
                  <th>Ukuran</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div className="document-name">
                        <div className="document-icon">
                          {doc.format === "PDF" ? (
                            <FileText size={19} />
                          ) : (
                            <FileSpreadsheet size={19} />
                          )}
                        </div>

                        <div>
                          <strong>{doc.name}</strong>
                          <span>{doc.format}</span>
                        </div>
                      </div>
                    </td>

                    <td>{doc.category || "Belum Dikategorikan"}</td>
                    <td>{formatDate(doc.uploadDate)}</td>
                    <td>{formatSize(doc.size)}</td>

                    <td>
                      <span
                        className={
                          doc.status === "Sudah Ditinjau"
                            ? "status status-reviewed"
                            : "status status-review"
                        }
                      >
                        {doc.status || "Perlu Ditinjau"}
                      </span>
                    </td>

                    <td>
                      <div className="document-actions">
                        <button
                          className="view-document-button"
                          title="Lihat dokumen"
                          onClick={() => handleView(doc)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          className="download-document-button"
                          title="Unduh dokumen"
                          onClick={() => handleDownload(doc)}
                        >
                          <Download size={17} />
                        </button>

                        <button
                          className="edit-document-button"
                          title="Edit informasi dokumen"
                          onClick={() => handleOpenEdit(doc)}
                        >
                          <Edit3 size={17} />
                        </button>

                        <button
                          className="delete-document-button"
                          title="Hapus dokumen"
                          onClick={() => handleDelete(doc.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Formulir edit informasi dokumen */}
      {editingDocument && (
        <div className="document-modal-overlay">
          <div className="document-modal">
            <div className="document-modal-heading">
              <div>
                <h3>Edit Informasi Dokumen</h3>
                <p>Perbarui nama dan kategori dokumen.</p>
              </div>

              <button
                type="button"
                onClick={handleCloseEdit}
                disabled={isUpdatingInfo}
                title="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveDocumentInfo}>
              <div className="document-modal-field">
                <label htmlFor="edit-document-name">
                  Nama Dokumen
                </label>

                <input
                  id="edit-document-name"
                  type="text"
                  value={editName}
                  onChange={(event) => setEditName(event.target.value)}
                  placeholder="Masukkan nama dokumen"
                  required
                />
              </div>

              <div className="document-modal-field">
                <label htmlFor="edit-document-category">
                  Kategori Dokumen
                </label>

                <select
                  id="edit-document-category"
                  value={editCategory}
                  onChange={(event) => setEditCategory(event.target.value)}
                  required
                >
                  <option value="">Pilih kategori dokumen</option>

                  {documentCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="document-modal-note">
                Format file dan isi dokumen tidak akan berubah.
              </div>

              <div className="document-modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={handleCloseEdit}
                  disabled={isUpdatingInfo}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={isUpdatingInfo}
                >
                  <Save size={17} />
                  {isUpdatingInfo ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DocumentLibrary;

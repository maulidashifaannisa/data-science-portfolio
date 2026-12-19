
import { useRef, useState } from "react";

import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  X,
  CheckCircle,
  FolderOpen,
} from "lucide-react";

import { saveDocument } from "../utils/documentStorage";
import { saveActivity } from "../utils/activityStorage";

function UploadDocument() {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const allowedTypes = [".pdf", ".xlsx", ".xls", ".csv"];

  const handleFile = (file) => {
    if (!file) return;

    const extension = "." + file.name.split(".").pop().toLowerCase();

    if (!allowedTypes.includes(extension)) {
      setMessage(
        "Format file tidak didukung. Gunakan PDF, Excel, atau CSV."
      );
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setMessage("Silakan pilih dokumen terlebih dahulu.");
      return;
    }

    if (!category) {
      setMessage("Silakan pilih kategori dokumen.");
      return;
    }

    try {
      setIsSaving(true);
      setMessage("");

      const documentData = {
        id: crypto.randomUUID(),
        name: selectedFile.name,
        category: category,
        format: selectedFile.name.split(".").pop().toUpperCase(),
        size: selectedFile.size,
        uploadDate: new Date().toISOString(),
        status: "Belum Ditinjau",
        file: selectedFile,
      };

      // Menyimpan dokumen
      await saveDocument(documentData);

      // Mencatat aktivitas upload
      await saveActivity({
        type: "upload",
        description: `Mengunggah dokumen ke kategori ${category}.`,
        documentId: documentData.id,
        documentName: documentData.name,
      });

      setMessage("Dokumen berhasil disimpan dan dicatat!");

      setSelectedFile(null);
      setCategory("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Gagal menyimpan dokumen:", error);
      setMessage("Dokumen gagal disimpan. Silakan coba kembali.");
    } finally {
      setIsSaving(false);
    }
  };

  const formatSize = (size) => {
    return size < 1024 * 1024
      ? `${(size / 1024).toFixed(1)} KB`
      : `${(size / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="upload-page">
      <div className="page-intro">
        <h2>Upload Dokumen</h2>
        <p>
          Tambahkan dokumen pendukung perpajakan agar lebih mudah
          dikelompokkan dan diperiksa.
        </p>
      </div>

      <form className="upload-card" onSubmit={handleSubmit}>
        <div className="upload-heading">
          <div className="upload-heading-icon">
            <UploadCloud size={23} />
          </div>

          <div>
            <h3>Unggah Dokumen Baru</h3>
            <p>Pilih file yang ingin ditambahkan ke dalam sistem.</p>
          </div>
        </div>

        <div
          className="upload-dropzone"
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="dropzone-icon">
            <FolderOpen size={32} />
          </div>

          <h3>Pilih dokumen dari perangkat Anda</h3>
          <p>Klik area ini untuk memilih file.</p>
          <span>Format yang didukung: PDF, XLS, XLSX, dan CSV</span>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.xls,.xlsx,.csv"
            hidden
            onChange={(event) => handleFile(event.target.files[0])}
          />
        </div>

        {selectedFile && (
          <div className="selected-file">
            <div className="selected-file-icon">
              {selectedFile.name.toLowerCase().endsWith(".pdf") ? (
                <FileText size={22} />
              ) : (
                <FileSpreadsheet size={22} />
              )}
            </div>

            <div className="selected-file-info">
              <strong>{selectedFile.name}</strong>
              <span>{formatSize(selectedFile.size)}</span>
            </div>

            <button
              type="button"
              className="remove-file"
              onClick={() => {
                setSelectedFile(null);
                setMessage("");

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
            >
              <X size={19} />
            </button>
          </div>
        )}

        <div className="category-field">
          <label htmlFor="document-category">
            Kategori Dokumen
          </label>

          <select
            id="document-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Pilih kategori dokumen</option>
            <option value="Data Omzet">Data Omzet Usaha</option>
            <option value="Bukti Potong">Bukti Potong Pajak</option>
            <option value="Transaksi Usaha">
              Catatan Transaksi Usaha
            </option>
            <option value="Harta dan Kewajiban">
              Data Harta dan Kewajiban
            </option>
            <option value="Lainnya">Dokumen Lainnya</option>
          </select>
        </div>

        {message && (
          <div className="upload-message">
            {message ===
              "Dokumen berhasil disimpan dan dicatat!" && (
              <CheckCircle size={18} />
            )}
            <span>{message}</span>
          </div>
        )}

        <div className="upload-actions">
          <button
            type="button"
            className="secondary-button"
            disabled={isSaving}
            onClick={() => {
              setSelectedFile(null);
              setCategory("");
              setMessage("");

              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
          >
            Reset
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={isSaving}
          >
            <UploadCloud size={18} />
            {isSaving ? "Menyimpan..." : "Periksa Dokumen"}
          </button>
        </div>
      </form>

      <div className="upload-note">
        <FileText size={20} />

        <div>
          <strong>Informasi format dokumen</strong>
          <p>
            Pastikan dokumen yang dipilih memiliki format PDF,
            Excel, atau CSV. Periksa kembali isi dokumen sebelum
            digunakan.
          </p>
        </div>
      </div>
    </div>
  );
}

export default UploadDocument;

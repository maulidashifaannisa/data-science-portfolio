
const DB_NAME = "TaxDocumentManager";
const DB_VERSION = 2;
const STORE_NAME = "documents";
const ACTIVITY_STORE = "activities";

// Membuka database
const openDatabase = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Tempat penyimpanan dokumen
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
      }

      // Tempat penyimpanan riwayat aktivitas
      if (!db.objectStoreNames.contains(ACTIVITY_STORE)) {
        db.createObjectStore(ACTIVITY_STORE, {
          keyPath: "id",
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

// Menyimpan dokumen baru
export const saveDocument = async (documentData) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    store.put(documentData);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

// Mengambil seluruh dokumen
export const getDocuments = async () => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);

    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

// Mengambil dokumen berdasarkan ID
export const getDocumentById = async (id) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);

    const request = store.get(id);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

// Memperbarui informasi dokumen
export const updateDocument = async (id, updates) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    const request = store.get(id);

    request.onsuccess = () => {
      const existingDocument = request.result;

      if (!existingDocument) {
        transaction.abort();
        return;
      }

      const updatedDocument = {
        ...existingDocument,
        ...updates,
      };

      store.put(updatedDocument);
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(
        transaction.error ||
          new Error("Gagal memperbarui dokumen.")
      );
    };

    transaction.onabort = () => {
      db.close();
      reject(
        transaction.error ||
          new Error("Dokumen tidak ditemukan atau pembaruan dibatalkan.")
      );
    };
  });
};

// Menyimpan hasil ekstraksi dokumen
export const saveExtractedData = async (id, extractedData) => {
  return updateDocument(id, {
    extractedData: extractedData,
    extractionUpdatedAt: new Date().toISOString(),
  });
};

// Menghapus dokumen
export const deleteDocument = async (id) => {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    store.delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

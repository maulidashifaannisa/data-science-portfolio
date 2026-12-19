
const DB_NAME = "TaxDocumentManager";
const DB_VERSION = 2;
const ACTIVITY_STORE = "activities";
const DOCUMENT_STORE = "documents";

// Membuka database
const openActivityDatabase = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Memastikan tempat penyimpanan dokumen tersedia
      if (!db.objectStoreNames.contains(DOCUMENT_STORE)) {
        db.createObjectStore(DOCUMENT_STORE, {
          keyPath: "id",
        });
      }

      // Membuat tempat penyimpanan aktivitas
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

// Menyimpan aktivitas baru
export const saveActivity = async (activityData) => {
  const db = await openActivityDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      "readwrite"
    );

    const store = transaction.objectStore(ACTIVITY_STORE);

    const activity = {
      id: crypto.randomUUID(),
      ...activityData,
      createdAt: new Date().toISOString(),
    };

    store.add(activity);

    transaction.oncomplete = () => {
      db.close();
      resolve(activity);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

// Mengambil seluruh riwayat aktivitas
export const getActivities = async () => {
  const db = await openActivityDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      "readonly"
    );

    const store = transaction.objectStore(ACTIVITY_STORE);
    const request = store.getAll();

    request.onsuccess = () => {
      const activities = request.result.sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );

      resolve(activities);
    };

    request.onerror = () => reject(request.error);

    transaction.oncomplete = () => db.close();

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
};

// Menghapus seluruh riwayat aktivitas
export const clearActivities = async () => {
  const db = await openActivityDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      ACTIVITY_STORE,
      "readwrite"
    );

    const store = transaction.objectStore(ACTIVITY_STORE);
    store.clear();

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


import Papa from "papaparse";

// Membaca isi file CSV
export const readCSVFile = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error("File CSV memiliki kesalahan pembacaan."));
          return;
        }

        const data = results.data;

        resolve({
          fileName: file.name,
          totalRows: data.length,
          columns: results.meta.fields || [],
          data: data,
        });
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

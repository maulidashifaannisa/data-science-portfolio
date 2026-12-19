
import * as XLSX from "xlsx";

// Membaca isi file Excel
export const readExcelFile = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();

    const workbook = XLSX.read(arrayBuffer, {
      type: "array",
    });

    // Mengambil sheet pertama
    const firstSheetName = workbook.SheetNames[0];

    if (!firstSheetName) {
      throw new Error("File Excel tidak memiliki lembar kerja.");
    }

    const worksheet = workbook.Sheets[firstSheetName];

    // Mengubah isi Excel menjadi array data
    const data = XLSX.utils.sheet_to_json(worksheet, {
      defval: "",
    });

    return {
      fileName: file.name,
      sheetName: firstSheetName,
      totalRows: data.length,
      columns: data.length > 0 ? Object.keys(data[0]) : [],
      data: data,
    };
  } catch (error) {
    console.error("Gagal membaca file Excel:", error);
    throw new Error("File Excel tidak dapat dibaca.");
  }
};

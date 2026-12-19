
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// Mengatur worker PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

// Membaca teks dari dokumen PDF
export const readPDFFile = async (file) => {
  try {
    const arrayBuffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
    }).promise;

    let extractedText = "";

    // Membaca setiap halaman PDF
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent();

      const pageText = textContent.items
        .map((item) => item.str)
        .join(" ");

      extractedText += `Halaman ${pageNumber}\n${pageText}\n\n`;
    }

    return {
      fileName: file.name,
      totalPages: pdf.numPages,
      text: extractedText.trim(),
    };
  } catch (error) {
    console.error("Gagal membaca PDF:", error);
    throw new Error("Dokumen PDF tidak dapat dibaca.");
  }
};

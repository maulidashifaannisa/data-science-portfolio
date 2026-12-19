
# Tax Document Manager

Aplikasi berbasis web untuk membantu pengelolaan dan pengorganisasian dokumen perpajakan secara lebih terstruktur. Aplikasi ini dikembangkan sebagai bagian dari pengalaman Praktik Kerja Lapangan (PKL) di PT Kreatif Maju Bersama.

## Project Overview

Tax Document Manager dirancang untuk mempermudah pengguna dalam mengelola dokumen pendukung perpajakan melalui satu platform. Aplikasi ini menyediakan fitur pengunggahan dokumen, pengelompokan berdasarkan kategori, pemantauan kelengkapan dokumen, serta pencatatan aktivitas pengelolaan dokumen.

Pengembangan aplikasi berfokus pada kemudahan penggunaan, pengelolaan dokumen, dan penyajian informasi melalui antarmuka yang terstruktur.

## Objectives

- Mempermudah proses pengelolaan dokumen perpajakan.
- Mengorganisasikan dokumen berdasarkan kategori.
- Membantu memantau kelengkapan dokumen pendukung.
- Menyediakan riwayat aktivitas pengelolaan dokumen.
- Mengintegrasikan pembacaan dokumen dengan format yang umum digunakan.

## Main Features

### 1. Dashboard
Menampilkan ringkasan informasi dokumen untuk membantu pengguna memantau pengelolaan dokumen.

### 2. Upload Document
Memungkinkan pengguna mengunggah dokumen dengan format PDF, XLS, XLSX, dan CSV serta menentukan kategori dokumen.

### 3. Document Library
Menyediakan halaman pengelolaan dokumen yang telah disimpan, termasuk pencarian dan pengelolaan informasi dokumen.

### 4. Document Checklist
Membantu memantau ketersediaan dokumen berdasarkan lima kategori:
- Data Omzet Usaha
- Bukti Potong Pajak
- Catatan Transaksi Usaha
- Data Harta dan Kewajiban
- Dokumen Pendukung Lainnya

### 5. Activity History
Mencatat aktivitas pengelolaan dokumen agar aktivitas pengguna dapat ditinjau kembali.

### 6. Document Data Extraction
Menggunakan library pembaca PDF, Excel, dan CSV untuk mendukung proses pembacaan serta ekstraksi informasi dari dokumen.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application logic |
| CSS | Interface styling |
| IndexedDB | Local document storage |
| PDF.js | PDF document processing |
| SheetJS (XLSX) | Excel document processing |
| PapaParse | CSV document processing |
| Lucide React | Interface icons |

## Application Architecture

The application is developed using a component-based structure with separate directories for interface components, application pages, and document-processing utilities.

```text
src/
├── assets/
├── components/
│   ├── DocumentTable.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── StatCard.jsx
├── pages/
│   ├── ActivityHistory.jsx
│   ├── Dashboard.jsx
│   ├── DocumentChecklist.jsx
│   ├── DocumentDetail.jsx
│   ├── DocumentLibrary.jsx
│   └── UploadDocument.jsx
├── utils/
│   ├── activityStorage.js
│   ├── csvReader.js
│   ├── documentStorage.js
│   ├── excelReader.js
│   └── pdfReader.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Installation and Setup

1. Clone this repository:

```bash
git clone https://github.com/maulidashifaannisa/data-science-portfolio.git
```

2. Navigate to the project directory:

```bash
cd data-science-portfolio/projects/tax-document-manager
```

3. Install dependencies:

```bash
npm install
```

4. Run the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## Storage Information

This application uses IndexedDB in the browser to store document data and activity records locally. It does not use a centralized cloud database.

## Project Information

- **Project Name:** Tax Document Manager
- **Organization:** PT Kreatif Maju Bersama
- **Project Type:** Internship Project
- **Development:** Web Application
- **Status:** Internship Project

## Disclaimer

This application was developed for document management purposes. It is not a substitute for professional tax consultation or official tax reporting systems.

---

Developed as part of a Practical Work Internship (PKL) project at PT Kreatif Maju Bersama.

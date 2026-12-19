# SPT Maker – Personal Income Tax Return Preparation Application

## Project Overview

SPT Maker is a web-based application prototype designed to help individual taxpayers prepare their Annual Income Tax Return (SPT Tahunan). The application provides a structured workflow for entering taxpayer information, recording business turnover, managing tax details, and generating printable SPT drafts.

## Key Features

- **Taxpayer Information:** Enter personal and taxpayer details.
- **Turnover Management:** Record monthly business turnover and import data from Excel or CSV files.
- **Tax Calculation:** Estimate tax obligations based on the selected tax scheme.
- **Tax Attachments:** Manage income, tax withholding, assets, liabilities, and family information.
- **Document Upload:** Attach supporting tax documents in PDF format.
- **SPT Preview:** Review and print the prepared tax return forms.

## Tech Stack

- React 19
- JavaScript
- Vite
- CSS
- SheetJS (XLSX)
- PDF.js

## Project Structure

```text
spt-maker-tax-return-application/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

## Installation

```bash
npm install
npm run dev
```

## Notes

This project is a frontend prototype. It does not include backend integration or direct submission to the Directorate General of Taxes (DJP). Tax calculations are estimates and should be validated against applicable tax regulations.

---

**Project Category:** Web Development | Tax Technology

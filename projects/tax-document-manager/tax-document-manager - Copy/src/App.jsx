
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import UploadDocument from "./pages/UploadDocument";
import DocumentLibrary from "./pages/DocumentLibrary";
import ActivityHistory from "./pages/ActivityHistory";
import DocumentChecklist from "./pages/DocumentChecklist";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Navbar title={activePage} />

        <div className="page-content">
          {activePage === "Dashboard" && (
            <Dashboard onNavigate={setActivePage} />
          )}

          {activePage === "Upload Dokumen" && (
            <UploadDocument />
          )}

          {activePage === "Dokumen Saya" && (
            <DocumentLibrary />
          )}

          {activePage === "Checklist Dokumen" && (
            <DocumentChecklist />
          )}

          {activePage === "Riwayat Aktivitas" && (
            <ActivityHistory />
          )}

          {![
            "Dashboard",
            "Upload Dokumen",
            "Dokumen Saya",
            "Checklist Dokumen",
            "Riwayat Aktivitas",
          ].includes(activePage) && (
            <div className="empty-page">
              <h2>{activePage}</h2>
              <p>
                Halaman ini akan kita kembangkan pada tahap berikutnya.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

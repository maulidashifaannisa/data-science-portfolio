
import {
  LayoutDashboard,
  UploadCloud,
  FolderOpen,
  History,
  Settings,
  FileText,
  ChevronRight,
  ClipboardCheck,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Upload Dokumen", icon: UploadCloud },
  { name: "Dokumen Saya", icon: FolderOpen },
  { name: "Checklist Dokumen", icon: ClipboardCheck },
  { name: "Riwayat Aktivitas", icon: History },
];

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <FileText size={24} />
        </div>

        <div>
          <h2>Tax Document</h2>
          <span>Management System</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MENU UTAMA</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => onNavigate(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>

              {activePage === item.name && (
                <ChevronRight
                  size={16}
                  className="menu-arrow"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button className="menu-item">
          <Settings size={19} />
          <span>Pengaturan</span>
        </button>

        <div className="sidebar-profile">
          <div className="profile-avatar">U</div>

          <div>
            <strong>Pengguna</strong>
            <span>Wajib Pajak UMKM</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

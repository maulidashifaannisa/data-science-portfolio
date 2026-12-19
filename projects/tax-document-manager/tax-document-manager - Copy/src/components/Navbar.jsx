import { Bell, Search } from "lucide-react";

function Navbar({ title }) {
  return (
    <header className="navbar">
      <div>
        <h2>{title}</h2>
        <p>Kelola dan pantau dokumen perpajakan Anda.</p>
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Cari dokumen..." />
        </div>

        <button className="notification-button">
          <Bell size={20} />
        </button>

        <div className="navbar-avatar">U</div>
      </div>
    </header>
  );
}

export default Navbar;
import { PAGES } from "../../constants/app.js";

export default function AppLayout({ activePage, children, onLogout, onPageChange, status }) {
  return (
    <main className="app-page">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">RF</span>
          <div>
            <strong>Attendance</strong>
            <small>School Dashboard</small>
          </div>
        </div>

        <nav className="nav-list" aria-label="Dashboard sections">
          {PAGES.map(([id, label]) => (
            <button
              className={`nav-button ${activePage === id ? "active" : ""}`}
              key={id}
              onClick={() => onPageChange(id)}
              type="button"
            >
              {label}
            </button>
          ))}
        </nav>

        <button className="ghost-button" onClick={onLogout} type="button">
          Logout
        </button>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">RFID-Based School Attendance System</p>
            <h2>{PAGES.find(([id]) => id === activePage)?.[1]}</h2>
          </div>
          <div className="status-pill">
            <span></span>
            {status}
          </div>
        </header>

        {children}
      </section>
    </main>
  );
}

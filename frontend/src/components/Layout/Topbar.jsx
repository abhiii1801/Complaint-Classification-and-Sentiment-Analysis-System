import { useLocation } from "react-router-dom";

const PAGE_TITLES = {
  "/predict": "Complaint Prediction",
  "/analytics": "Model Analytics",
};

function Topbar({ onHamburgerClick }) {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || "ComplaintIQ";

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          className="hamburger-btn"
          onClick={onHamburgerClick}
          aria-label="Toggle navigation"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1 className="topbar-title">{title}</h1>
      </div>
      <div className="topbar-meta">
        <span className="topbar-badge">Model: Logistic Regression</span>
        <span className="topbar-badge">162,411 samples</span>
      </div>
    </header>
  );
}

export default Topbar;

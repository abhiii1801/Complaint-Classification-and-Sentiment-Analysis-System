import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, isCollapsed, onClose, onToggleCollapse }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-logo">
          <svg
            className="sidebar-logo-icon"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="2" y="2" width="8" height="8" rx="2" fill="#5B5FEF" />
            <rect
              x="12"
              y="2"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.7"
            />
            <rect
              x="22"
              y="2"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.4"
            />
            <rect
              x="2"
              y="12"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.7"
            />
            <rect x="12" y="12" width="8" height="8" rx="2" fill="#5B5FEF" />
            <rect
              x="22"
              y="12"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.7"
            />
            <rect
              x="2"
              y="22"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.4"
            />
            <rect
              x="12"
              y="22"
              width="8"
              height="8"
              rx="2"
              fill="#5B5FEF"
              opacity="0.7"
            />
            <rect x="22" y="22" width="8" height="8" rx="2" fill="#5B5FEF" />
          </svg>
          <span className="sidebar-logo-text">ComplaintIQ</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/predict"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
            onClick={onClose}
          >
            <svg
              className="sidebar-nav-icon"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="3" y="2" width="14" height="16" rx="2" />
              <line x1="6" y1="6" x2="14" y2="6" />
              <line x1="6" y1="9" x2="12" y2="9" />
              <line x1="6" y1="12" x2="10" y2="12" />
            </svg>
            <span className="nav-label">Predict</span>
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
            onClick={onClose}
          >
            <svg
              className="sidebar-nav-icon"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect x="2" y="10" width="4" height="8" rx="1" />
              <rect x="8" y="6" width="4" height="12" rx="1" />
              <rect x="14" y="2" width="4" height="16" rx="1" />
            </svg>
            <span className="nav-label">Analytics</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-model-pill">
            <span className="sidebar-model-dot" />
            <span className="sidebar-model-text">LR · 87.01% acc</span>
          </div>
          <button 
            className="collapse-btn" 
            onClick={onToggleCollapse} 
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isCollapsed ? (
                <>
                  <polyline points="13 17 18 12 13 7" />
                  <line x1="6" y1="17" x2="11" y2="12" />
                  <line x1="6" y1="7" x2="11" y2="12" />
                </>
              ) : (
                <>
                  <polyline points="11 17 6 12 11 7" />
                  <polyline points="18 17 13 12 18 7" />
                </>
              )}
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

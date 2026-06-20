import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Topbar from "./components/Layout/Topbar";
import PredictPage from "./pages/PredictPage";
import AnalyticsPage from "./pages/AnalyticsPage";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <BrowserRouter>
      <div className={`app-layout ${isCollapsed ? "collapsed" : ""}`}>
        {isLoading && <div className="loading-bar" />}
        <Sidebar
          isOpen={sidebarOpen}
          isCollapsed={isCollapsed}
          onClose={() => setSidebarOpen(false)}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
        />
        <Topbar onHamburgerClick={() => setSidebarOpen((v) => !v)} />
        <main className="main-content">
          <Routes>
            <Route
              path="/predict"
              element={<PredictPage setLoading={setIsLoading} />}
            />
            <Route
              path="/analytics"
              element={<AnalyticsPage setLoading={setIsLoading} />}
            />
            <Route path="*" element={<Navigate to="/predict" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

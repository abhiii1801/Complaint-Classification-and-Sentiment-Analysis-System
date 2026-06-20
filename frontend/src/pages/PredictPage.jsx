import { useState } from "react";
import TextInputPanel from "../components/Predict/TextInputPanel";
import ResultCard from "../components/Predict/ResultCard";
import { predictComplaint } from "../services/api";

function PredictPage({ setLoading }) {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (text) => {
    setIsLoading(true);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await predictComplaint(text);
      setResult(data);
    } catch (err) {
      setError(
        "Could not connect to the API. Make sure the server is running at localhost:8000."
      );
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  const handleClear = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="page-container">
      {error && (
        <div className="error-banner" id="error-banner">
          <span className="error-banner-text">{error}</span>
          <button
            className="error-banner-btn"
            onClick={() => setError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="predict-layout">
        <TextInputPanel onSubmit={handleSubmit} isLoading={isLoading} />

        <div className="result-panel">
          {result ? (
            <ResultCard result={result} onClear={handleClear} />
          ) : (
            <div className="card" style={{ flex: 1, display: "flex" }}>
              <div className="empty-state">
                <svg
                  className="empty-state-icon"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="12"
                    y="6"
                    width="40"
                    height="52"
                    rx="4"
                    stroke="#C4C8D8"
                    strokeWidth="2"
                    fill="#F7F8FC"
                  />
                  <line
                    x1="20"
                    y1="18"
                    x2="44"
                    y2="18"
                    stroke="#D1D5DB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="20"
                    y1="24"
                    x2="40"
                    y2="24"
                    stroke="#D1D5DB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="20"
                    y1="30"
                    x2="36"
                    y2="30"
                    stroke="#D1D5DB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="20"
                    y1="36"
                    x2="38"
                    y2="36"
                    stroke="#D1D5DB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="52"
                    cy="48"
                    r="16"
                    stroke="#C4C8D8"
                    strokeWidth="2"
                    fill="#FFFFFF"
                  />
                  <circle
                    cx="52"
                    cy="48"
                    r="8"
                    stroke="#5B5FEF"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.5"
                  />
                  <line
                    x1="63"
                    y1="59"
                    x2="72"
                    y2="68"
                    stroke="#C4C8D8"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="empty-state-text">
                  Your analysis will appear here
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PredictPage;

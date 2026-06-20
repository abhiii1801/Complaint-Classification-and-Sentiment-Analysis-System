import CategoryBadge from "../Cards/CategoryBadge";
import SentimentBadge from "../Cards/SentimentBadge";
import ConfidenceBar from "./ConfidenceBar";

function ResultCard({ result, onClear }) {
  const confidencePct = (result.confidence * 100).toFixed(1);
  const gaugePosition = ((result.sentiment_score + 1) / 2) * 100;

  return (
    <div className="result-card" id="result-card">
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <CategoryBadge category={result.category} />
      </div>

      <div className="result-section">
        <div className="result-label">Model Confidence</div>
        <div className="confidence-value">{confidencePct}%</div>
        <ConfidenceBar value={result.confidence} />
      </div>

      <div className="result-section">
        <div className="result-label">Detected Sentiment</div>
        <SentimentBadge sentiment={result.sentiment} />
        <div className="sentiment-score">
          Score: {result.sentiment_score.toFixed(2)}
        </div>
      </div>

      <div className="result-section">
        <div className="result-label">Sentiment Score Gauge</div>
        <div className="sentiment-gauge">
          <div className="gauge-track">
            <div
              className="gauge-thumb"
              style={{ left: `${gaugePosition}%` }}
            />
          </div>
          <div className="gauge-labels">
            <span>Very Negative</span>
            <span>Very Positive</span>
          </div>
        </div>
      </div>

      <button className="clear-btn" onClick={onClear} id="clear-btn">
        ← Clear and analyze another complaint
      </button>
    </div>
  );
}

export default ResultCard;

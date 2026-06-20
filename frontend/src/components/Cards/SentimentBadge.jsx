function SentimentBadge({ sentiment }) {
  const lower = (sentiment || "").toLowerCase();
  let cls = "neutral";
  let label = "Neutral →";

  if (lower === "positive") {
    cls = "positive";
    label = "Positive ↑";
  } else if (lower === "negative") {
    cls = "negative";
    label = "Negative ↓";
  }

  return (
    <span className={`sentiment-badge ${cls}`} id="sentiment-badge">
      {label}
    </span>
  );
}

export default SentimentBadge;

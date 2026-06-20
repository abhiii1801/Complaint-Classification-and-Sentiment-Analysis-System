function ConfidenceBar({ value }) {
  const pct = Math.round(value * 1000) / 10;
  let cls = "low";
  if (pct >= 80) cls = "high";
  else if (pct >= 60) cls = "medium";

  return (
    <div className="confidence-bar-track" id="confidence-bar">
      <div
        className={`confidence-bar-fill ${cls}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default ConfidenceBar;

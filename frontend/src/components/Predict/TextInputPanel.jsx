import { useState } from "react";

const EXAMPLES = [
  "My credit card was charged twice for the same transaction.",
  "There is an incorrect late payment on my credit report from 3 years ago.",
  "A debt collector keeps calling me for a debt I already paid off.",
  "My mortgage servicer applied my payment to the wrong month.",
  "My bank account was frozen without any notice or explanation.",
  "Someone stole my identity and opened a credit card in my name.",
  "The bank charged me an overdraft fee even though I had enough funds.",
  "My mortgage company says I missed a payment, but I have the receipt.",
];

function TextInputPanel({ onSubmit, isLoading }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim() && !isLoading) {
      onSubmit(text.trim());
    }
  };

  const handleExample = (example) => {
    setText(example);
  };

  return (
    <div className="input-panel">
      <div className="card" style={{ flex: 1 }}>
        <span className="eyebrow-label">Complaint Analysis</span>
        <h2 className="input-panel-title">Classify a Complaint</h2>

        <div className="textarea-wrapper">
          <label className="textarea-label" htmlFor="complaint-input">
            Enter complaint text
          </label>
          <textarea
            id="complaint-input"
            className="complaint-textarea"
            placeholder="Paste or type a customer complaint here — e.g. 'I was charged twice on my credit card and support refused to help.'"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading}
          />
          <span className="char-counter">
            {text.length} character{text.length !== 1 ? "s" : ""}
          </span>
        </div>

        <button
          id="analyze-btn"
          className="btn-primary"
          onClick={handleSubmit}
          disabled={!text.trim() || isLoading}
        >
          {isLoading ? (
            <>
              Analyzing
              <span className="dot-loader">
                <span />
                <span />
                <span />
              </span>
            </>
          ) : (
            "Analyze Complaint →"
          )}
        </button>

        <div className="examples-section">
          <div className="examples-title">Try an example</div>
          <div className="examples-grid">
            {EXAMPLES.map((ex, i) => (
              <button
                key={i}
                className="example-chip"
                onClick={() => handleExample(ex)}
                disabled={isLoading}
                id={`example-chip-${i}`}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TextInputPanel;

import { useState } from "react";

function FeatureTagCloud({ words, activeCategory }) {
  return (
    <div className="tag-cloud" key={activeCategory}>
      {words.map((item, idx) => {
        let rankClass = "rank-low";
        if (item.rank <= 5) rankClass = "rank-high";
        else if (item.rank <= 10) rankClass = "rank-mid";

        return (
          <span
            key={`${activeCategory}-${item.word}`}
            className={`tag-chip ${rankClass}`}
            style={{ animationDelay: `${idx * 30}ms` }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
}

export default FeatureTagCloud;

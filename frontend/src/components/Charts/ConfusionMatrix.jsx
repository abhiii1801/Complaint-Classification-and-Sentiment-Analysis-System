import { useState } from "react";
import { CATEGORY_CONFIG } from "../Cards/CategoryBadge";

function formatLabel(key) {
  const config = CATEGORY_CONFIG[key];
  return config ? config.label : key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function ConfusionMatrix({ labels, matrix }) {
  const [hoveredCell, setHoveredCell] = useState(null);

  // Find max value per row for color interpolation
  const rowMaxes = matrix.map((row) => Math.max(...row));
  const globalMax = Math.max(...rowMaxes);

  const getColor = (value, rowIdx) => {
    const intensity = value / globalMax;
    const r = Math.round(91 + (255 - 91) * (1 - intensity));
    const g = Math.round(95 + (255 - 95) * (1 - intensity));
    const b = Math.round(239 + (255 - 239) * (1 - intensity));
    return `rgb(${r}, ${g}, ${b})`;
  };

  const getTextColor = (value) => {
    return value / globalMax > 0.5 ? "#FFFFFF" : "#1A1D2E";
  };

  return (
    <div className="confusion-matrix-wrapper" id="confusion-matrix">
      <table className="confusion-matrix">
        <thead>
          <tr>
            <th />
            {labels.map((label) => (
              <th key={label}>
                Pred:<br />{formatLabel(label)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {matrix.map((row, rowIdx) => (
            <tr key={labels[rowIdx]}>
              <th className="row-header">
                Actual:<br />{formatLabel(labels[rowIdx])}
              </th>
              {row.map((value, colIdx) => {
                const isDiagonal = rowIdx === colIdx;
                const isHovered =
                  hoveredCell &&
                  hoveredCell.row === rowIdx &&
                  hoveredCell.col === colIdx;

                return (
                  <td
                    key={colIdx}
                    className={isDiagonal ? "diagonal" : ""}
                    style={{
                      backgroundColor: getColor(value, rowIdx),
                      color: getTextColor(value),
                    }}
                    onMouseEnter={() =>
                      setHoveredCell({ row: rowIdx, col: colIdx })
                    }
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    {value.toLocaleString()}
                    {isDiagonal && (
                      <span style={{ marginLeft: 4, fontSize: 10 }}>✓</span>
                    )}
                    {isHovered && (
                      <div className="matrix-tooltip">
                        Actual: {formatLabel(labels[rowIdx])} → Predicted:{" "}
                        {formatLabel(labels[colIdx])} → {value.toLocaleString()}{" "}
                        complaints
                      </div>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="matrix-note">
        Strongest confusion: credit_reporting ↔ debt_collection (1,046
        misclassifications)
      </div>
    </div>
  );
}

export default ConfusionMatrix;

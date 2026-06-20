import { useState, useEffect, useRef } from "react";

function useCountUp(target, duration = 1200, decimals = 0) {
  const [value, setValue] = useState(0);
  const startTimeRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    if (target === undefined || target === null) return;
    const numTarget = typeof target === "string" ? parseFloat(target.replace(/,/g, "")) : target;
    if (isNaN(numTarget)) {
      setValue(target);
      return;
    }

    startTimeRef.current = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numTarget;
      setValue(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  if (typeof target === "string" && isNaN(parseFloat(target.replace(/,/g, "")))) {
    return target;
  }

  const numVal = typeof value === "number" ? value : 0;

  if (decimals === 0) {
    return Math.round(numVal).toLocaleString();
  }
  return numVal.toFixed(decimals);
}

function KPICard({ eyebrow, value, subtext, decimals = 0, suffix = "" }) {
  const displayValue = useCountUp(value, 1200, decimals);

  return (
    <div className="kpi-card" id={`kpi-${eyebrow.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="kpi-eyebrow">{eyebrow}</div>
      <div className="kpi-value">
        {displayValue}
        {suffix}
      </div>
      <div className="kpi-subtext">{subtext}</div>
    </div>
  );
}

export default KPICard;

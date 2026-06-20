import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0];
  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{d.name}</div>
      <div className="custom-tooltip-item">
        <span className="custom-tooltip-dot" style={{ background: d.payload.fill }} />
        {d.value.toLocaleString()} ({d.payload.percentage}%)
      </div>
    </div>
  );
};

function DonutChart({
  data,
  colors,
  centerValue,
  centerLabel,
  height = 300,
}) {
  return (
    <div style={{ position: "relative" }}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            dataKey="value"
            nameKey="name"
            paddingAngle={2}
            strokeWidth={0}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      {centerValue && (
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <div className="donut-center-value">{centerValue}</div>
          {centerLabel && (
            <div className="donut-center-label">{centerLabel}</div>
          )}
        </div>
      )}
    </div>
  );
}

export default DonutChart;

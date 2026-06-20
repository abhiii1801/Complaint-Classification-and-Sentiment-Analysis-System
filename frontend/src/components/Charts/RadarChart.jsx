import {
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{d.metric}</div>
      <div className="custom-tooltip-item">
        Value: {d.value.toFixed(2)}
      </div>
    </div>
  );
};

function RadarChartComponent({ data, height = 300 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsRadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
        <PolarGrid stroke="#E4E7F0" />
        <PolarAngleAxis
          dataKey="metric"
          tick={{
            fontSize: 12,
            fill: "#6B7280",
            fontFamily: "'Inter', sans-serif",
          }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 1]}
          tick={{
            fontSize: 10,
            fill: "#9CA3AF",
            fontFamily: "'JetBrains Mono', monospace",
          }}
          tickCount={5}
        />
        <Radar
          name="Model"
          dataKey="value"
          stroke="#5B5FEF"
          fill="#5B5FEF"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Tooltip content={<CustomTooltip />} />
      </RechartsRadarChart>
    </ResponsiveContainer>
  );
}

export default RadarChartComponent;

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="custom-tooltip-item">
          <span
            className="custom-tooltip-dot"
            style={{ background: p.fill }}
          />
          {p.name}: {p.value}%
        </div>
      ))}
    </div>
  );
};

function SentimentStackedBar({ data, height = 320 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={data}
        margin={{ top: 0, right: 10, bottom: 0, left: 10 }}
      >
        <XAxis
          dataKey="name"
          tick={{
            fontSize: 12,
            fill: "#6B7280",
            fontFamily: "'Inter', sans-serif",
          }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{
            fontSize: 12,
            fill: "#6B7280",
            fontFamily: "'JetBrains Mono', monospace",
          }}
          axisLine={false}
          tickLine={false}
          domain={[0, 100]}
          tickFormatter={(v) => `${v}%`}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(91,95,239,0.06)" }} />
        <Bar
          dataKey="Positive"
          stackId="stack"
          fill="#22C55E"
          radius={[0, 0, 0, 0]}
          barSize={40}
        />
        <Bar
          dataKey="Neutral"
          stackId="stack"
          fill="#F59E0B"
          radius={[0, 0, 0, 0]}
          barSize={40}
        />
        <Bar
          dataKey="Negative"
          stackId="stack"
          fill="#EF4444"
          radius={[4, 4, 0, 0]}
          barSize={40}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default SentimentStackedBar;

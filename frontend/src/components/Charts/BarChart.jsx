import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="custom-tooltip">
      <div className="custom-tooltip-label">{d.name}</div>
      <div className="custom-tooltip-item">
        Count: {d.value.toLocaleString()}
      </div>
      <div className="custom-tooltip-item">
        Share: {d.percentage}%
      </div>
    </div>
  );
};

const renderCustomLabel = (props) => {
  const { x, y, width, height, value, percentage } = props;
  return (
    <text
      x={x + width + 8}
      y={y + height / 2}
      fill="#6B7280"
      textAnchor="start"
      dominantBaseline="middle"
      fontSize={12}
      fontFamily="'JetBrains Mono', monospace"
    >
      {value.toLocaleString()} — {percentage}%
    </text>
  );
};

function HorizontalBarChart({ data, height = 320 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsBarChart
        data={data}
        layout="vertical"
        margin={{ top: 0, right: 120, bottom: 0, left: 20 }}
      >
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={140}
          tick={{
            fontSize: 13,
            fill: "#1A1D2E",
            fontFamily: "'Inter', sans-serif",
          }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(91,95,239,0.06)" }} />
        <Bar
          dataKey="value"
          radius={[0, 6, 6, 0]}
          barSize={28}
        >
          {data.map((entry, index) => (
            <Cell
              key={`bar-${index}`}
              fill="rgba(91,95,239,0.8)"
            />
          ))}
          <LabelList
            dataKey="value"
            content={(props) => {
              const item = data[props.index];
              return renderCustomLabel({ ...props, percentage: item?.percentage });
            }}
          />
        </Bar>
      </RechartsBarChart>
    </ResponsiveContainer>
  );
}

export default HorizontalBarChart;

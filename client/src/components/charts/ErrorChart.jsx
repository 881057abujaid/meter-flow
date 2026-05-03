import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const ErrorChart = ({ data }) => {

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[250px] opacity-20">
        <PieChart width={200} height={200}>
          <Pie data={[{v:1}]} dataKey="v" outerRadius={60} innerRadius={40} fill="rgba(255,255,255,0.1)" stroke="none" />
        </PieChart>
        <p className="text-[10px] font-bold uppercase tracking-widest mt-2" style={{ color: "var(--color-text-muted)" }}>
          No activity recorded
        </p>
      </div>
    );
  }

  const formattedData = data.map((item) => ({
    name: String(item._id) === "200" ? "Success" : "Errors",
    value: item.count,
    color: String(item._id) === "200" ? "var(--color-brand-cyan)" : "#f43f5e",
    hex:   String(item._id) === "200" ? "#00f2fe"              : "#f43f5e"
  }));

  const total = formattedData.reduce((acc, cur) => acc + cur.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      const percent = ((item.value / total) * 100).toFixed(1);
      return (
        <div
          className="px-4 py-3 rounded-xl text-xs glass-card"
          style={{
            background: "rgba(15, 23, 42, 0.9)",
            border: "1px solid var(--color-border-default)",
          }}
        >
          <p className="font-black uppercase tracking-widest mb-1.5"
            style={{ color: "var(--color-text-muted)", fontSize: 9 }}>
            {item.name}
          </p>
          <p className="font-black text-sm" style={{ color: item.color }}>
            {item.value.toLocaleString()}
            <span className="ml-2 text-[10px] font-bold"
              style={{ color: "var(--color-text-secondary)" }}>
              ({percent}%)
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }) => (
    <div className="flex items-center justify-center gap-8 mt-4">
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{
              background: formattedData[i]?.hex,
              boxShadow: `0 0 6px ${formattedData[i]?.hex}80`
            }}
          />
          <span
            className="text-[10px] font-black uppercase tracking-widest"
            style={{ color: "var(--color-text-muted)" }}
          >
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full" style={{ height: 250 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <defs>
            {/* Glow filters for each slice */}
            <filter id="glowSuccess">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowError">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <Pie
            data={formattedData}
            dataKey="value"
            nameKey="name"
            outerRadius={82}
            innerRadius={56}
            paddingAngle={4}
            stroke="none"
            strokeWidth={0}
          >
            {formattedData.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.hex}
                opacity={0.9}
                style={{ filter: `drop-shadow(0 0 8px ${entry.hex}60)` }}
              />
            ))}
          </Pie>

          <Tooltip
            content={<CustomTooltip />}
            cursor={false}
          />

          <Legend
            content={<CustomLegend />}
            verticalAlign="bottom"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ErrorChart;
import {
  XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, Area, AreaChart
} from "recharts";

const UsageChart = ({ data }) => {

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] opacity-20">
        <AreaChart width={400} height={200} data={[{count: 10}, {count: 20}, {count: 15}, {count: 30}, {count: 25}, {count: 40}]}>
          <Area type="monotone" dataKey="count" stroke="#4facfe" fill="#4facfe" fillOpacity={0.1} />
        </AreaChart>
        <p className="text-[10px] font-bold uppercase tracking-widest mt-4" style={{ color: "var(--color-text-muted)" }}>
          No usage data logged yet
        </p>
      </div>
    );
  }

  const formattedData = data.map(item => ({
    ...item,
    date: (() => {
      const d = new Date(item._id);
      return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short"
      });
    })()
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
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
            {item.date}
          </p>
          <p className="font-black text-sm" style={{ color: "var(--color-brand-cyan)" }}>
            {item.count.toLocaleString()}
            <span className="ml-1.5 text-[10px] font-bold"
              style={{ color: "var(--color-text-secondary)" }}>
              requests
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full min-h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            {/* Primary cyan gradient fill */}
            <linearGradient id="gradCyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#00f2fe" stopOpacity={0.2} />
              <stop offset="60%"  stopColor="#4facfe" stopOpacity={0.05} />
              <stop offset="100%" stopColor="#7367f0" stopOpacity={0}    />
            </linearGradient>

            {/* Stroke gradient (left-to-right cyan → blue) */}
            <linearGradient id="gradStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#00f2fe" />
              <stop offset="50%"  stopColor="#4facfe" />
              <stop offset="100%" stopColor="#7367f0" />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="4 8"
            stroke="rgba(0,242,254,0.04)"
            vertical={false}
          />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 9, fill: "var(--color-text-muted)", fontWeight: 700, letterSpacing: "0.1em" }}
            tickLine={false}
            axisLine={false}
            dy={10}
          />

          <YAxis
            tick={{ fontSize: 9, fill: "var(--color-text-muted)", fontWeight: 700 }}
            tickLine={false}
            axisLine={false}
            dx={-4}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "rgba(0,242,254,0.1)",
              strokeWidth: 2,
            }}
          />

          <Area
            type="monotone"
            dataKey="count"
            stroke="url(#gradStroke)"
            strokeWidth={3}
            fill="url(#gradCyan)"
            dot={false}
            activeDot={{
              r: 6,
              fill: "#00f2fe",
              stroke: "#030308",
              strokeWidth: 2,
              style: { filter: "drop-shadow(0 0 10px #00f2fe)" }
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsageChart;
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

type Datum = Record<string, string | number>;

export function ScoreChart({
  data,
  type = "area",
  xKey = "date",
  yKey = "score",
  color = "#003152",
  height = 260,
  theme = "azure",
}: {
  data: Datum[];
  type?: "area" | "line" | "bar" | "pie";
  xKey?: string;
  yKey?: string;
  color?: string;
  height?: number;
  theme?: "azure" | "admin";
}) {
  const isAdmin = theme === "admin";
  const grid = isAdmin ? "#1C3A40" : "#E5EEF5";
  const text = isAdmin ? "#8FB5AE" : "#64748B";
  const tooltipStyle = isAdmin
    ? { background: "#0F2A2F", border: "1px solid #1C3A40", borderRadius: 12, color: "#E6FDF6" }
    : { background: "#fff", border: "1px solid #E5EEF5", borderRadius: 12 };

  if (type === "pie") {
    const palette = isAdmin ? ["#02F5A1", "#8FB5AE", "#F5474E"] : ["#003152", "#ADDFF1", "#8FCBE8"];
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data as Datum[]} dataKey={yKey || "value"} nameKey={xKey || "name"} innerRadius={60} outerRadius={95} paddingAngle={2}>
            {data.map((_, i) => (
              <Cell key={i} fill={palette[i % palette.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ color: text }} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === "bar") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={xKey} stroke={text} fontSize={12} />
          <YAxis stroke={text} fontSize={12} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey={yKey} fill={color} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (type === "line") {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey={xKey} stroke={text} fontSize={12} />
          <YAxis stroke={text} fontSize={12} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={3} dot={{ r: 3, fill: color }} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.45} />
            <stop offset="100%" stopColor={color} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={grid} strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={xKey} stroke={text} fontSize={12} />
        <YAxis stroke={text} fontSize={12} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey={yKey} stroke={color} strokeWidth={3} fill={`url(#grad-${color})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

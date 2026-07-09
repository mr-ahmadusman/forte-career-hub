export function ATSScoreCard({ score, theme = "azure" }: { score: number; theme?: "azure" | "admin" }) {
  const clamped = Math.max(0, Math.min(100, score));
  const color =
    theme === "admin"
      ? "#02F5A1"
      : clamped < 50
      ? "#ef4444"
      : clamped < 75
      ? "#f59e0b"
      : "#003152";
  const radius = 56;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (clamped / 100) * circ;
  return (
    <div className={`flex flex-col items-center rounded-2xl p-6 ${theme === "admin" ? "bg-[#0F2A2F] text-[#E6FDF6]" : "bg-white text-[#003152] shadow-md"}`}>
      <svg width="140" height="140" viewBox="0 0 140 140" className="-rotate-90">
        <circle cx="70" cy="70" r={radius} fill="none" strokeWidth="12" stroke={theme === "admin" ? "#1C3A40" : "#E5EEF5"} />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          stroke={color}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms ease" }}
        />
      </svg>
      <div className="-mt-24 text-center">
        <div className="font-display text-4xl font-bold" style={{ color }}>{clamped}</div>
        <div className={`text-xs uppercase tracking-widest ${theme === "admin" ? "text-[#8FB5AE]" : "text-slate-500"}`}>ATS Score</div>
      </div>
      <div className="mt-16 text-center text-sm font-medium">
        {clamped >= 75 ? "Excellent match" : clamped >= 50 ? "Room to improve" : "Needs work"}
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, FileText, Mic, Mail, TrendingUp } from "lucide-react";
import { ScoreChart } from "../components/ScoreChart";
import { adminApi, type AnalyticsPayload } from "../api/adminApi";

export const Route = createFileRoute("/_admin/admin/dashboard")({
  component: AdminDashboard,
});

const statCfg = [
  { key: "users", label: "Total Users", icon: Users },
  { key: "resumes", label: "Resumes Analyzed", icon: FileText },
  { key: "interviews", label: "Interviews Run", icon: Mic },
  { key: "coverLetters", label: "Cover Letters", icon: Mail },
] as const;

function AdminDashboard() {
  const [data, setData] = useState<AnalyticsPayload | null>(null);

  useEffect(() => {
    adminApi.getAnalytics().then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#02F5A1]">console › overview</div>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#E6FDF6]">Admin Dashboard</h1>
        </div>
        <div className="hidden rounded-full border border-[#1C3A40] bg-[#0F2A2F] px-3 py-1 font-mono text-xs text-[#8FB5AE] sm:block">
          Live · last sync 2s ago
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCfg.map((s) => {
          const Icon = s.icon;
          const value = data?.totals[s.key] ?? 0;
          return (
            <div key={s.key} className="group relative overflow-hidden rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-5 transition hover:border-[#02F5A1]/50 hover:shadow-[0_0_40px_-8px_rgba(2,245,161,0.4)]">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#02F5A1]/5 blur-2xl transition group-hover:bg-[#02F5A1]/15" />
              <div className="relative flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#02F5A1]/10 text-[#02F5A1]">
                  <Icon className="h-5 w-5" />
                </div>
                <TrendingUp className="h-4 w-4 text-[#02F5A1]" />
              </div>
              <div className="relative mt-4 font-mono text-3xl font-bold text-[#02F5A1]">{value.toLocaleString()}</div>
              <div className="relative text-xs uppercase tracking-widest text-[#8FB5AE]">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#E6FDF6]">Platform usage · 30d</h2>
            <p className="text-xs text-[#8FB5AE]">Daily signups (rolling)</p>
          </div>
          <span className="rounded-full border border-[#02F5A1]/30 bg-[#02F5A1]/10 px-3 py-1 font-mono text-xs text-[#02F5A1]">+18.4%</span>
        </div>
        {data && <ScoreChart data={data.dailySignups} yKey="count" xKey="date" color="#02F5A1" theme="admin" />}
      </div>

      <div className="rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
        <h2 className="mb-4 font-display text-lg font-semibold text-[#E6FDF6]">Recent signups</h2>
        <div className="overflow-hidden rounded-xl border border-[#1C3A40]">
          <table className="w-full text-sm">
            <thead className="bg-[#07191E] text-left text-xs uppercase tracking-widest text-[#8FB5AE]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {["Alex Parker", "Priya Shah", "Marcus Chen", "Elena Rossi", "Jordan Blake", "Sara Martinez"].map((n, i) => (
                <tr key={n} className="border-t border-[#1C3A40] hover:bg-white/5">
                  <td className="px-4 py-3 font-semibold text-[#E6FDF6]">{n}</td>
                  <td className="px-4 py-3 text-[#8FB5AE]">{n.toLowerCase().replace(" ", ".")}@example.com</td>
                  <td className="px-4 py-3 font-mono text-[#8FB5AE]">2026-07-0{i + 1}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${i === 3 ? "bg-[#F5474E]/15 text-[#F5474E]" : "bg-[#02F5A1]/15 text-[#02F5A1]"}`}>
                      {i === 3 ? "Blocked" : "Active"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

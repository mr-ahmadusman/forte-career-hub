import { createFileRoute, Link } from "@tanstack/react-router";
import { FileSearch, FileEdit, Mic, Mail, Target, TrendingUp, Flame, FileText, ArrowUpRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ScoreChart } from "../components/ScoreChart";
import { RECENT_ACTIVITY, SCORE_TREND } from "../lib/mockData";

export const Route = createFileRoute("/_user/dashboard")({
  component: Dashboard,
});

const stats = [
  { icon: FileText, label: "Resumes analyzed", value: 12, delta: "+3 this week" },
  { icon: Mic, label: "Interviews taken", value: 7, delta: "+2 this week" },
  { icon: TrendingUp, label: "Avg ATS score", value: "82%", delta: "+6 pts" },
  { icon: Flame, label: "Current streak", value: "8 days", delta: "Keep it up" },
];

const actions = [
  { to: "/resume-analyzer", label: "Analyze Resume", icon: FileSearch, color: "#003152" },
  { to: "/resume-builder", label: "Build Resume", icon: FileEdit, color: "#0a4a73" },
  { to: "/mock-interview", label: "Mock Interview", icon: Mic, color: "#003152" },
  { to: "/cover-letter", label: "Cover Letter", icon: Mail, color: "#0a4a73" },
  { to: "/skill-gap", label: "Skill Gap", icon: Target, color: "#003152" },
];

const statusColor: Record<string, string> = {
  success: "bg-emerald-100 text-emerald-700",
  info: "bg-sky-100 text-sky-700",
  warning: "bg-amber-100 text-amber-700",
};

function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl azure-gradient p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ADDFF1] opacity-20 blur-3xl" />
        <div className="text-sm text-white/70">Welcome back,</div>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{user?.name} 👋</h1>
        <p className="mt-2 max-w-xl text-white/80">Your career copilot summary for today. You're on an 8-day streak — nice.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#ADDFF1] text-[#003152]"><Icon className="h-5 w-5" /></div>
                <span className="text-[10px] font-semibold uppercase text-emerald-600">{s.delta}</span>
              </div>
              <div className="mt-3 font-display text-3xl font-bold text-[#003152]">{s.value}</div>
              <div className="text-sm text-slate-600">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#003152]">ATS Score trend</h3>
              <p className="text-xs text-slate-500">Last 8 weeks</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Trending up</span>
          </div>
          <ScoreChart data={SCORE_TREND} color="#003152" />
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h3 className="font-display text-lg font-semibold text-[#003152]">Quick actions</h3>
          <div className="mt-4 grid gap-2">
            {actions.map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.to}
                  to={a.to}
                  className="group flex items-center justify-between rounded-xl border border-azure-light/60 bg-azure-soft px-3 py-2.5 text-sm font-semibold text-[#003152] transition hover:border-[#003152] hover:bg-[#ADDFF1]"
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {a.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <h3 className="font-display text-lg font-semibold text-[#003152]">Recent activity</h3>
        <div className="mt-4 overflow-hidden rounded-xl border border-azure-light/40">
          <table className="w-full text-sm">
            <thead className="bg-azure-soft text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Detail</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_ACTIVITY.map((a) => (
                <tr key={a.id} className="border-t border-azure-light/40 hover:bg-azure-soft/60">
                  <td className="px-4 py-3 font-semibold text-[#003152]">{a.action}</td>
                  <td className="px-4 py-3 text-slate-600">{a.detail}</td>
                  <td className="px-4 py-3 text-slate-500">{a.date}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusColor[a.status]}`}>{a.status}</span>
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

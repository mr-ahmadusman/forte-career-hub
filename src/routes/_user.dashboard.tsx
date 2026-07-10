import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileSearch, FileEdit, Mic, Mail, Target, TrendingUp, Flame, FileText,
  ArrowUpRight, Calendar, Award, BookOpen, Sparkles, CheckCircle2, Circle,
  Briefcase, MapPin, Clock,
} from "lucide-react";
import { useState } from "react";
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
  { to: "/resume-analyzer", label: "Analyze Resume", icon: FileSearch },
  { to: "/resume-builder", label: "Build Resume", icon: FileEdit },
  { to: "/mock-interview", label: "Mock Interview", icon: Mic },
  { to: "/cover-letter", label: "Cover Letter", icon: Mail },
  { to: "/skill-gap", label: "Skill Gap", icon: Target },
];

const upcoming = [
  { title: "Behavioral Interview", role: "Product Manager · Stripe", time: "Today · 4:30 PM", tag: "Mock" },
  { title: "Resume Review", role: "Senior Frontend · Vercel", time: "Tomorrow · 10:00 AM", tag: "AI" },
  { title: "System Design Round", role: "Staff Engineer · Airbnb", time: "Fri · 2:00 PM", tag: "Mock" },
];

const jobMatches = [
  { role: "Senior Frontend Engineer", company: "Vercel", loc: "Remote", match: 94, salary: "$180K–$220K" },
  { role: "Product Designer", company: "Figma", loc: "San Francisco", match: 88, salary: "$150K–$190K" },
  { role: "Full-Stack Engineer", company: "Linear", loc: "Remote", match: 82, salary: "$170K–$210K" },
];

const learning = [
  { name: "System Design Fundamentals", pct: 72, hrs: "8h left" },
  { name: "Advanced React Patterns", pct: 45, hrs: "12h left" },
  { name: "Behavioral Interview Mastery", pct: 90, hrs: "1h left" },
];

const initialGoals = [
  { id: 1, label: "Reach 90% ATS score", done: false },
  { id: 2, label: "Complete 5 mock interviews", done: true },
  { id: 3, label: "Apply to 10 target roles", done: false },
  { id: 4, label: "Finish System Design course", done: false },
];

const badges = [
  { name: "First Resume", icon: "📄", earned: true },
  { name: "Interview Ace", icon: "🎤", earned: true },
  { name: "Streak x7", icon: "🔥", earned: true },
  { name: "ATS 90+", icon: "🎯", earned: false },
  { name: "Skill Master", icon: "🧠", earned: false },
  { name: "Offer Won", icon: "🏆", earned: false },
];

const statusColor: Record<string, string> = {
  success: "bg-emerald-100 text-emerald-700",
  info: "bg-sky-100 text-sky-700",
  warning: "bg-amber-100 text-amber-700",
};

function Dashboard() {
  const { user } = useAuth();
  const [goals, setGoals] = useState(initialGoals);
  const done = goals.filter((g) => g.done).length;
  const goalPct = Math.round((done / goals.length) * 100);

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl azure-gradient p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ADDFF1] opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white opacity-10 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="min-w-0">
            <div className="text-sm text-white/70">Welcome back,</div>
            <h1 className="truncate font-display text-2xl font-bold sm:text-4xl">{user?.name} 👋</h1>
            <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
              Your career copilot summary for today. You're on an 8-day streak — nice.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/resume-analyzer" className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#003152] hover:bg-[#ADDFF1]">
                Analyze new resume
              </Link>
              <Link to="/mock-interview" className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">
                Start mock interview
              </Link>
            </div>
          </div>
          <div className="hidden shrink-0 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur lg:block">
            <div className="text-xs uppercase tracking-widest text-white/70">Today's tip</div>
            <div className="mt-1 flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#ADDFF1]" />
              <p className="max-w-[16rem] text-sm text-white/90">Quantify one more achievement in your resume — numbers 3× recruiter reply rate.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl bg-white/90 p-5 shadow-md backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#ADDFF1] text-[#003152]"><Icon className="h-5 w-5" /></div>
                <span className="text-[10px] font-semibold uppercase text-emerald-600">{s.delta}</span>
              </div>
              <div className="mt-3 font-display text-2xl font-bold text-[#003152] sm:text-3xl">{s.value}</div>
              <div className="text-sm text-slate-600">{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Chart + Quick actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white/90 p-4 shadow-md backdrop-blur sm:p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#003152]">ATS Score trend</h3>
              <p className="text-xs text-slate-500">Last 8 weeks</p>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Trending up</span>
          </div>
          <ScoreChart data={SCORE_TREND} color="#003152" />
        </div>
        <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur">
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
                  <span className="flex min-w-0 items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{a.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Goals + Upcoming */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-[#003152]">Weekly goals</h3>
              <p className="text-xs text-slate-500">{done}/{goals.length} complete</p>
            </div>
            <div className="shrink-0 font-display text-2xl font-bold text-[#003152]">{goalPct}%</div>
          </div>
          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-azure-soft">
            <div className="h-full rounded-full bg-gradient-to-r from-[#003152] to-[#0a4a73] transition-all" style={{ width: `${goalPct}%` }} />
          </div>
          <ul className="space-y-2">
            {goals.map((g) => (
              <li key={g.id}>
                <button
                  onClick={() => setGoals(goals.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x)))}
                  className="flex w-full items-center gap-3 rounded-xl border border-azure-light/60 bg-azure-soft px-3 py-2.5 text-left transition hover:border-[#003152]"
                >
                  {g.done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-slate-400" />
                  )}
                  <span className={`text-sm font-medium ${g.done ? "text-slate-400 line-through" : "text-[#003152]"}`}>{g.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#003152]" />
              <h3 className="font-display text-lg font-semibold text-[#003152]">Upcoming</h3>
            </div>
            <Link to="/mock-interview" className="text-xs font-semibold text-[#003152] hover:underline">Schedule</Link>
          </div>
          <ul className="space-y-3">
            {upcoming.map((u) => (
              <li key={u.title} className="flex items-start gap-3 rounded-xl border border-azure-light/60 bg-azure-soft p-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#003152] text-white">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="truncate text-sm font-semibold text-[#003152]">{u.title}</div>
                    <span className="rounded-full bg-[#ADDFF1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#003152]">{u.tag}</span>
                  </div>
                  <div className="truncate text-xs text-slate-500">{u.role}</div>
                  <div className="mt-0.5 text-xs font-semibold text-[#0a4a73]">{u.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Job matches + Learning */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#003152]" />
              <h3 className="font-display text-lg font-semibold text-[#003152]">Recommended jobs</h3>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">AI-matched</span>
          </div>
          <div className="space-y-3">
            {jobMatches.map((j) => (
              <div key={j.role} className="grid gap-3 rounded-xl border border-azure-light/60 bg-azure-soft p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0">
                  <div className="truncate font-semibold text-[#003152]">{j.role}</div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{j.company}</span>
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{j.loc}</span>
                    <span>{j.salary}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:justify-end">
                  <div className="text-right">
                    <div className="font-display text-xl font-bold text-emerald-600">{j.match}%</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400">match</div>
                  </div>
                  <button className="rounded-xl bg-[#003152] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0a4a73]">Apply</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#003152]" />
            <h3 className="font-display text-lg font-semibold text-[#003152]">Learning path</h3>
          </div>
          <div className="space-y-4">
            {learning.map((l) => (
              <div key={l.name}>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <div className="truncate text-sm font-semibold text-[#003152]">{l.name}</div>
                  <div className="shrink-0 text-xs text-slate-500">{l.pct}%</div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-azure-soft">
                  <div className="h-full rounded-full bg-[#003152]" style={{ width: `${l.pct}%` }} />
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-slate-400">{l.hrs}</div>
              </div>
            ))}
          </div>
          <Link to="/skill-gap" className="mt-5 flex items-center justify-center gap-1 rounded-xl bg-azure-soft py-2 text-xs font-semibold text-[#003152] hover:bg-[#ADDFF1]">
            View all courses <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Achievements */}
      <div className="rounded-2xl bg-white/90 p-6 shadow-md backdrop-blur">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#003152]" />
            <h3 className="font-display text-lg font-semibold text-[#003152]">Achievements</h3>
          </div>
          <span className="text-xs text-slate-500">{badges.filter((b) => b.earned).length}/{badges.length} unlocked</span>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {badges.map((b) => (
            <div
              key={b.name}
              className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition ${
                b.earned
                  ? "border-[#ADDFF1] bg-gradient-to-b from-white to-[#ADDFF1]/40 shadow-sm"
                  : "border-dashed border-slate-200 bg-slate-50 opacity-60"
              }`}
            >
              <div className="text-2xl">{b.icon}</div>
              <div className="text-[10px] font-semibold uppercase tracking-widest text-[#003152]">{b.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-2xl bg-white/90 p-4 shadow-md backdrop-blur sm:p-6">
        <h3 className="font-display text-lg font-semibold text-[#003152]">Recent activity</h3>
        <div className="mt-4 -mx-4 overflow-x-auto sm:mx-0 sm:overflow-hidden sm:rounded-xl sm:border sm:border-azure-light/40">
          <table className="w-full min-w-[560px] text-sm">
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

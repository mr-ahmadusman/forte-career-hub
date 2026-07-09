import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ExternalLink, CheckCircle2, XCircle } from "lucide-react";
import { SKILL_GAP_ROWS } from "../lib/mockData";

export const Route = createFileRoute("/_user/skill-gap")({
  component: SkillGap,
});

const roles = ["Senior Frontend Engineer", "Backend Engineer", "Full-Stack Engineer", "Data Scientist", "Product Manager"];

const courses = [
  { title: "Kubernetes for Developers", platform: "KodeKloud", url: "#" },
  { title: "GraphQL: The Complete Guide", platform: "Frontend Masters", url: "#" },
  { title: "AWS Lambda + IAM Deep Dive", platform: "A Cloud Guru", url: "#" },
  { title: "Modern E2E Testing with Playwright", platform: "Testing JavaScript", url: "#" },
  { title: "System Design Interviews", platform: "ByteByteGo", url: "#" },
];

function SkillGap() {
  const [role, setRole] = useState(roles[0]);
  const match = useMemo(() => {
    const have = SKILL_GAP_ROWS.filter((r) => r.status === "have").length;
    return Math.round((have / SKILL_GAP_ROWS.length) * 100);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#003152]">Skill Gap Analysis</h1>
          <p className="text-slate-600">See exactly what to learn to land your target role.</p>
        </div>
        <select value={role} onChange={(e) => setRole(e.target.value)} className="rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm font-semibold text-[#003152]">
          {roles.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-500">Overall match</div>
            <div className="font-display text-3xl font-bold text-[#003152]">{match}%</div>
          </div>
          <div className="text-right text-xs text-slate-500">Target: <span className="font-semibold text-[#003152]">{role}</span></div>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-azure-soft">
          <div className="h-full azure-gradient transition-all" style={{ width: `${match}%` }} />
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-md">
        <h2 className="mb-4 font-display text-lg font-semibold text-[#003152]">Skill breakdown</h2>
        <div className="overflow-hidden rounded-xl border border-azure-light/40">
          <table className="w-full text-sm">
            <thead className="bg-azure-soft text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Your skill</th>
                <th className="px-4 py-3">Required skill</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {SKILL_GAP_ROWS.map((r, i) => (
                <tr key={i} className="border-t border-azure-light/40 hover:bg-azure-soft/60">
                  <td className="px-4 py-3 text-slate-700">{r.yours}</td>
                  <td className="px-4 py-3 font-semibold text-[#003152]">{r.required}</td>
                  <td className="px-4 py-3">
                    {r.status === "have" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700"><CheckCircle2 className="h-3 w-3" /> Have</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700"><XCircle className="h-3 w-3" /> Missing</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-[#003152]">Recommended for you</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.title} className="rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">{c.platform}</div>
              <div className="mt-1 font-display text-base font-semibold text-[#003152]">{c.title}</div>
              <a href={c.url} className="mt-4 inline-flex items-center gap-1 rounded-lg bg-[#ADDFF1] px-3 py-1.5 text-xs font-semibold text-[#003152] hover:bg-[#8fcbe8]">
                Open <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

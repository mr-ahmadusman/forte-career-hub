import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, Sparkles, Download, Loader2 } from "lucide-react";

export const Route = createFileRoute("/_user/resume-builder")({
  component: ResumeBuilder,
});

interface Exp { id: string; role: string; company: string; start: string; end: string; bullets: string }
interface Edu { id: string; degree: string; school: string; year: string }

const rid = () => Math.random().toString(36).slice(2, 8);
const templates = [
  { id: "modern", name: "Modern", accent: "#003152" },
  { id: "elegant", name: "Elegant", accent: "#0a4a73" },
  { id: "compact", name: "Compact", accent: "#003152" },
];

function ResumeBuilder() {
  const [template, setTemplate] = useState("modern");
  const [personal, setPersonal] = useState({ name: "Alex Parker", title: "Senior Frontend Engineer", email: "alex@parker.dev", phone: "+1 555 0113", location: "Remote · SF" });
  const [experience, setExperience] = useState<Exp[]>([
    { id: rid(), role: "Senior Frontend Engineer", company: "Vercel", start: "2023", end: "Present", bullets: "Led migration to React 19 · Cut TTI by 42% · Shipped design system used by 60+ eng." },
    { id: rid(), role: "Frontend Engineer", company: "Linear", start: "2020", end: "2023", bullets: "Owned the issue view · Introduced end-to-end tests · Mentored 4 juniors." },
  ]);
  const [education, setEducation] = useState<Edu[]>([{ id: rid(), degree: "B.S. Computer Science", school: "UC Berkeley", year: "2020" }]);
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript", "Node.js", "GraphQL", "Playwright"]);
  const [newSkill, setNewSkill] = useState("");
  const [aiLoading, setAiLoading] = useState<string | null>(null);

  function aiImprove(section: string) {
    setAiLoading(section);
    setTimeout(() => {
      toast.success(`${section} improved with AI`);
      setAiLoading(null);
      if (section === "Summary") setPersonal((p) => ({ ...p, title: p.title + " · Systems-focused · Design-minded" }));
    }, 1200);
  }

  const accent = templates.find((t) => t.id === template)?.accent || "#003152";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#003152]">Resume Builder</h1>
          <p className="text-slate-600">Build, refine with AI, and export a polished resume.</p>
        </div>
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl bg-[#003152] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#0a4a73]">
          <Download className="h-4 w-4" /> Export PDF
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => setTemplate(t.id)}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              template === t.id ? "border-[#003152] bg-[#003152] text-white" : "border-azure-light bg-white text-[#003152] hover:bg-[#ADDFF1]/40"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Form */}
        <div className="space-y-4">
          <Section title="Personal Info" onAi={() => aiImprove("Summary")} loading={aiLoading === "Summary"}>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(personal).map(([k, v]) => (
                <input key={k} value={v} onChange={(e) => setPersonal((p) => ({ ...p, [k]: e.target.value }))} placeholder={k} className="rounded-xl border border-azure-light bg-white px-3 py-2 text-sm outline-none focus:border-[#003152]" />
              ))}
            </div>
          </Section>

          <Section title="Experience" onAi={() => aiImprove("Experience")} loading={aiLoading === "Experience"}>
            <div className="space-y-3">
              {experience.map((e, i) => (
                <div key={e.id} className="rounded-xl border border-azure-light/60 bg-azure-soft p-3">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input value={e.role} onChange={(ev) => setExperience((x) => x.map((r) => r.id === e.id ? { ...r, role: ev.target.value } : r))} placeholder="Role" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                    <input value={e.company} onChange={(ev) => setExperience((x) => x.map((r) => r.id === e.id ? { ...r, company: ev.target.value } : r))} placeholder="Company" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                    <input value={e.start} onChange={(ev) => setExperience((x) => x.map((r) => r.id === e.id ? { ...r, start: ev.target.value } : r))} placeholder="Start" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                    <input value={e.end} onChange={(ev) => setExperience((x) => x.map((r) => r.id === e.id ? { ...r, end: ev.target.value } : r))} placeholder="End" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                  </div>
                  <textarea value={e.bullets} onChange={(ev) => setExperience((x) => x.map((r) => r.id === e.id ? { ...r, bullets: ev.target.value } : r))} rows={3} placeholder="Bullets separated by · or new line" className="mt-2 w-full resize-none rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                  <button onClick={() => setExperience((x) => x.filter((r) => r.id !== e.id))} className="mt-2 inline-flex items-center gap-1 text-xs text-red-600 hover:underline">
                    <Trash2 className="h-3 w-3" /> Remove
                  </button>
                  <span className="ml-2 text-xs text-slate-500">Entry {i + 1}</span>
                </div>
              ))}
              <button onClick={() => setExperience((x) => [...x, { id: rid(), role: "", company: "", start: "", end: "", bullets: "" }])} className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#003152] px-3 py-2 text-sm font-semibold text-[#003152] hover:bg-[#ADDFF1]/30">
                <Plus className="h-4 w-4" /> Add experience
              </button>
            </div>
          </Section>

          <Section title="Education" onAi={() => aiImprove("Education")} loading={aiLoading === "Education"}>
            <div className="space-y-3">
              {education.map((e) => (
                <div key={e.id} className="grid gap-2 rounded-xl border border-azure-light/60 bg-azure-soft p-3 sm:grid-cols-3">
                  <input value={e.degree} onChange={(ev) => setEducation((x) => x.map((r) => r.id === e.id ? { ...r, degree: ev.target.value } : r))} placeholder="Degree" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                  <input value={e.school} onChange={(ev) => setEducation((x) => x.map((r) => r.id === e.id ? { ...r, school: ev.target.value } : r))} placeholder="School" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                  <input value={e.year} onChange={(ev) => setEducation((x) => x.map((r) => r.id === e.id ? { ...r, year: ev.target.value } : r))} placeholder="Year" className="rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
                </div>
              ))}
              <button onClick={() => setEducation((x) => [...x, { id: rid(), degree: "", school: "", year: "" }])} className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#003152] px-3 py-2 text-sm font-semibold text-[#003152] hover:bg-[#ADDFF1]/30">
                <Plus className="h-4 w-4" /> Add education
              </button>
            </div>
          </Section>

          <Section title="Skills" onAi={() => aiImprove("Skills")} loading={aiLoading === "Skills"}>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1 rounded-full bg-[#ADDFF1] px-3 py-1 text-xs font-semibold text-[#003152]">
                  {s}
                  <button onClick={() => setSkills((x) => x.filter((y) => y !== s))} className="text-[#003152]/70">×</button>
                </span>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add a skill" className="flex-1 rounded-lg border border-azure-light bg-white px-3 py-2 text-sm" />
              <button onClick={() => { if (newSkill.trim()) { setSkills((x) => [...x, newSkill.trim()]); setNewSkill(""); } }} className="rounded-lg bg-[#003152] px-3 py-2 text-sm font-semibold text-white hover:bg-[#0a4a73]">Add</button>
            </div>
          </Section>
        </div>

        {/* Preview */}
        <div className="sticky top-6 h-fit rounded-2xl bg-white p-8 shadow-xl">
          <div className="border-b-2" style={{ borderColor: accent }}>
            <h2 className="font-display text-2xl font-bold" style={{ color: accent }}>{personal.name}</h2>
            <p className="text-sm text-slate-600">{personal.title}</p>
            <p className="mt-1 text-xs text-slate-500">{personal.email} · {personal.phone} · {personal.location}</p>
          </div>
          <section className="mt-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: accent }}>Experience</h3>
            <div className="mt-2 space-y-3">
              {experience.map((e) => (
                <div key={e.id}>
                  <div className="flex items-baseline justify-between text-sm">
                    <div className="font-semibold text-slate-800">{e.role} <span className="text-slate-500">· {e.company}</span></div>
                    <div className="text-xs text-slate-500">{e.start} — {e.end}</div>
                  </div>
                  <ul className="mt-1 list-disc pl-5 text-xs text-slate-600">
                    {e.bullets.split(/[·\n]/).filter(Boolean).map((b, i) => (<li key={i}>{b.trim()}</li>))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section className="mt-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: accent }}>Education</h3>
            <div className="mt-2 space-y-1 text-sm">
              {education.map((e) => (<div key={e.id}>{e.degree} · <span className="text-slate-600">{e.school}</span> <span className="text-slate-500">({e.year})</span></div>))}
            </div>
          </section>
          <section className="mt-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: accent }}>Skills</h3>
            <p className="mt-1 text-sm text-slate-700">{skills.join(" · ")}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children, onAi, loading }: { title: string; children: React.ReactNode; onAi: () => void; loading: boolean }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-base font-semibold text-[#003152]">{title}</h3>
        <button onClick={onAi} disabled={loading} className="inline-flex items-center gap-1.5 rounded-lg bg-[#ADDFF1] px-3 py-1.5 text-xs font-semibold text-[#003152] hover:bg-[#8fcbe8] disabled:opacity-70">
          {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
          Improve with AI
        </button>
      </div>
      {children}
    </div>
  );
}

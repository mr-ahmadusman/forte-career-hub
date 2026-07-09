import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy, Download, Sparkles, Loader2 } from "lucide-react";

export const Route = createFileRoute("/_user/cover-letter")({
  component: CoverLetter,
});

const tones = ["Professional", "Friendly", "Confident"] as const;
type Tone = (typeof tones)[number];

function CoverLetter() {
  const [company, setCompany] = useState("Vercel");
  const [role, setRole] = useState("Senior Frontend Engineer");
  const [jd, setJd] = useState("");
  const [tone, setTone] = useState<Tone>("Professional");
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState("");

  function generate() {
    if (!company || !role) return toast.error("Company and role are required");
    setLoading(true);
    setTimeout(() => {
      setLetter(
        `Dear ${company} Hiring Team,\n\nI'm writing to express my enthusiastic interest in the ${role} position at ${company}. Over the past five years, I've built and scaled frontend systems used by millions of developers — most recently leading a React 19 migration that cut Time to Interactive by 42%.\n\nWhat draws me to ${company} is your relentless focus on developer experience. In my current role, I championed a design system that increased component reuse by 3x and reduced UI regressions by half. I'd love to bring that same rigor to your product surface.\n\nI'd welcome the chance to discuss how my background in performance, accessibility, and design-engineer collaboration could contribute to your team.\n\nSincerely,\nAlex Parker`,
      );
      setLoading(false);
      toast.success("Cover letter generated");
    }, 1400);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#003152]">Cover Letter Generator</h1>
        <p className="text-slate-600">Tailored, on-brand, delivered in seconds.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Company</label>
              <input value={company} onChange={(e) => setCompany(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Role</label>
              <input value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm font-semibold text-[#003152]">Job description</label>
            <textarea rows={9} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job description here..." className="w-full resize-none rounded-xl border border-azure-light bg-azure-soft px-4 py-3 text-sm outline-none focus:border-[#003152]" />
          </div>
          <div className="mt-4">
            <label className="mb-2 block text-sm font-semibold text-[#003152]">Tone</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((t) => (
                <button key={t} onClick={() => setTone(t)} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tone === t ? "bg-[#003152] text-white" : "bg-azure-soft text-[#003152] hover:bg-[#ADDFF1]"}`}>{t}</button>
              ))}
            </div>
          </div>
          <button onClick={generate} disabled={loading} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#003152] px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#0a4a73] disabled:opacity-70">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {loading ? "Generating..." : "Generate letter"}
          </button>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-md">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[#003152]">Your cover letter</h3>
            <div className="flex gap-2">
              <button onClick={() => { navigator.clipboard.writeText(letter); toast.success("Copied"); }} disabled={!letter} className="inline-flex items-center gap-1 rounded-lg border border-azure-light bg-white px-3 py-1.5 text-xs font-semibold text-[#003152] hover:bg-azure-soft disabled:opacity-50">
                <Copy className="h-3.5 w-3.5" /> Copy
              </button>
              <button onClick={() => toast.success("Downloading...")} disabled={!letter} className="inline-flex items-center gap-1 rounded-lg bg-[#003152] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0a4a73] disabled:opacity-50">
                <Download className="h-3.5 w-3.5" /> Download
              </button>
            </div>
          </div>
          <textarea value={letter} onChange={(e) => setLetter(e.target.value)} rows={20} placeholder="Your generated letter will appear here — you can edit inline." className="w-full resize-none rounded-xl border border-azure-light bg-azure-soft/40 p-5 font-mono text-sm leading-relaxed outline-none focus:border-[#003152]" />
        </div>
      </div>
    </div>
  );
}

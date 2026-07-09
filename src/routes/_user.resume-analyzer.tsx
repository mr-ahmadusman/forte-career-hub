import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Sparkles, Download, X, CheckCircle2, AlertTriangle } from "lucide-react";
import { ResumeUploadBox } from "../components/ResumeUploadBox";
import { ATSScoreCard } from "../components/ATSScoreCard";
import { resumeApi, type AnalyzeResumeResponse } from "../api/resumeApi";

export const Route = createFileRoute("/_user/resume-analyzer")({
  component: ResumeAnalyzer,
});

function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeResumeResponse | null>(null);
  const [missing, setMissing] = useState<string[]>([]);

  async function analyze() {
    if (!file) return toast.error("Upload a resume first");
    if (jd.trim().length < 30) return toast.error("Paste a longer job description");
    setLoading(true);
    try {
      const r = await resumeApi.analyzeResume({ file, jobDescription: jd });
      setResult(r);
      setMissing(r.missingKeywords);
      toast.success("Analysis complete");
    } catch {
      toast.error("Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#003152]">Resume Analyzer</h1>
        <p className="text-slate-600">Upload your resume and paste a job description to get an ATS-grade score.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-3 font-display text-lg font-semibold text-[#003152]">1. Upload resume</h2>
          <ResumeUploadBox onFile={setFile} />
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <h2 className="mb-3 font-display text-lg font-semibold text-[#003152]">2. Paste job description</h2>
          <textarea
            rows={10}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            className="w-full resize-none rounded-xl border border-azure-light bg-azure-soft px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]"
            placeholder="Paste the full job description here..."
          />
          <button
            onClick={analyze}
            disabled={loading}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#003152] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a4a73] disabled:opacity-70"
          >
            <Sparkles className="h-4 w-4" />
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
      </div>

      {loading && (
        <div className="grid gap-6 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-52 animate-pulse rounded-2xl bg-white shadow-md" />
          ))}
        </div>
      )}

      {result && !loading && (
        <div className="grid gap-6 lg:grid-cols-3">
          <ATSScoreCard score={result.atsScore} />
          <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-2">
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-[#003152]">
              <AlertTriangle className="h-5 w-5 text-amber-500" /> Missing keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {missing.length === 0 && <span className="text-sm text-slate-500">All key terms present ✨</span>}
              {missing.map((k) => (
                <span key={k} className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                  {k}
                  <button onClick={() => setMissing((m) => m.filter((x) => x !== k))}><X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
            <h3 className="mt-6 mb-2 font-display text-sm font-semibold uppercase tracking-wide text-slate-500">Matched keywords</h3>
            <div className="flex flex-wrap gap-2">
              {result.matchedKeywords.map((k) => (
                <span key={k} className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{k}</span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-[#003152]">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" /> Strengths
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {result.strengths.map((s) => (
                <li key={s} className="flex gap-2"><span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" /> {s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-md lg:col-span-2">
            <h3 className="mb-3 font-display text-lg font-semibold text-[#003152]">Improvements</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {result.improvements.map((s) => (
                <li key={s} className="flex gap-2"><span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003152]" /> {s}</li>
              ))}
            </ul>
            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ADDFF1] px-4 py-2.5 text-sm font-semibold text-[#003152] hover:bg-[#8fcbe8]">
              <Download className="h-4 w-4" /> Download report
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

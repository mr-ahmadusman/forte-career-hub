import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { PublicNavbar } from "../components/layout/PublicNavbar";
import { PublicFooter } from "../components/layout/PublicFooter";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Ascend.ai" },
      { name: "description", content: "Simple, honest pricing for career tools that actually work." },
    ],
  }),
  component: Pricing,
});

const tiers = [
  { name: "Free", price: "Free", tag: "Get started", features: ["3 resume analyses / mo", "5 cover letters / mo", "Basic mock interviews", "1 resume template"], cta: "Start free" },
  { name: "Pro", price: "Free", tag: "Most popular", features: ["Unlimited resume analyses", "Unlimited cover letters", "Advanced mock interviews + feedback", "All resume templates", "Skill gap plans"], cta: "Start free", featured: true },
  { name: "Premium", price: "Free", tag: "Career sprint", features: ["Everything in Pro", "Priority AI processing", "Human review add-on", "Career roadmap sessions", "Team seats"], cta: "Start free" },
];

const compareRows = [
  ["Resume analyses / mo", "3", "Unlimited", "Unlimited"],
  ["Cover letters / mo", "5", "Unlimited", "Unlimited"],
  ["Mock interview rounds", "Basic", "Advanced", "Advanced + Human"],
  ["Resume templates", "1", "All", "All + Custom"],
  ["Skill gap plans", "—", "✓", "✓"],
  ["Priority support", "—", "—", "✓"],
];

const faqs = [
  { q: "Is Ascend.ai really free?", a: "Yes — all tiers currently show 'Free' as we're in early access. Pricing goes live later this year with a generous free forever plan." },
  { q: "Do you store my resume?", a: "Only if you save it. Analyses can run without persisting your file, and you can delete data any time." },
  { q: "Can teams use this?", a: "Premium supports team seats for career-services groups, bootcamps, and universities." },
  { q: "Which formats are supported?", a: "PDF and DOCX up to 5MB. Exports are PDF and DOCX." },
  { q: "Is my data used for training?", a: "No. Your uploads and answers are never used to train models." },
];

function Pricing() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="relative py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-[#003152] sm:text-6xl">Simple, honest pricing</h1>
          <p className="mt-4 text-lg text-slate-600">Everything is free while we're in early access.</p>
        </div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-6 px-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-3xl border p-8 shadow-md transition hover:-translate-y-1 hover:shadow-2xl ${
                t.featured ? "border-[#003152] bg-[#003152] text-white" : "border-azure-light/60 bg-white"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 right-6 rounded-full bg-[#ADDFF1] px-3 py-1 text-xs font-semibold text-[#003152]">Most popular</span>
              )}
              <div className={`text-xs font-semibold uppercase tracking-widest ${t.featured ? "text-[#ADDFF1]" : "text-slate-500"}`}>{t.tag}</div>
              <div className="mt-2 font-display text-2xl font-bold">{t.name}</div>
              <div className="mt-4 font-display text-5xl font-bold">{t.price}</div>
              <ul className={`mt-6 flex-1 space-y-3 text-sm ${t.featured ? "text-white/85" : "text-slate-700"}`}>
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.featured ? "text-[#ADDFF1]" : "text-[#003152]"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className={`mt-8 rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                  t.featured
                    ? "bg-[#ADDFF1] text-[#003152] hover:bg-[#8fcbe8]"
                    : "bg-[#003152] text-white hover:bg-[#0a4a73]"
                }`}
              >
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-azure-soft py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-[#003152] sm:text-4xl">Compare plans</h2>
          <div className="mt-10 overflow-hidden rounded-2xl border border-azure-light/60 bg-white shadow-md">
            <table className="w-full text-sm">
              <thead className="bg-[#003152] text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Feature</th>
                  <th className="px-4 py-3">Free</th>
                  <th className="px-4 py-3">Pro</th>
                  <th className="px-4 py-3">Premium</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row[0]} className="border-t border-azure-light/60 hover:bg-azure-soft">
                    <td className="px-4 py-3 font-medium text-[#003152]">{row[0]}</td>
                    {row.slice(1).map((c, i) => (
                      <td key={i} className="px-4 py-3 text-center text-slate-700">
                        {c === "—" ? <X className="mx-auto h-4 w-4 text-slate-400" /> : c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-display text-3xl font-bold text-[#003152] sm:text-4xl">FAQ</h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="rounded-2xl border border-azure-light/60 bg-white shadow-sm">
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-display text-base font-semibold text-[#003152]">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#003152] transition ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <div className="px-5 pb-5 text-sm text-slate-600">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

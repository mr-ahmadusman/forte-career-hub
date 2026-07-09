import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Target, Users, Sparkles } from "lucide-react";
import { PublicNavbar } from "../components/layout/PublicNavbar";
import { PublicFooter } from "../components/layout/PublicFooter";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ascend.ai" },
      { name: "description", content: "Our mission: make world-class career coaching accessible to everyone." },
    ],
  }),
  component: About,
});

const team = [
  { name: "Alex Parker", role: "CEO & Co-founder", img: "https://i.pravatar.cc/240?img=15" },
  { name: "Priya Shah", role: "Head of Product", img: "https://i.pravatar.cc/240?img=47" },
  { name: "Marcus Chen", role: "CTO", img: "https://i.pravatar.cc/240?img=12" },
  { name: "Elena Rossi", role: "Design Lead", img: "https://i.pravatar.cc/240?img=32" },
];

const values = [
  { icon: Heart, t: "Human-first AI", d: "AI should amplify people, not replace them. Every feature earns its keep in the job hunt." },
  { icon: Target, t: "Outcomes, not vanity", d: "We track offers landed and skills learned — not sign-ups." },
  { icon: Users, t: "Radically accessible", d: "Career coaching costs $200/hr. Ours costs coffee money. That gap is our mission." },
  { icon: Sparkles, t: "Delightful craft", d: "A tool you use before an interview should feel calming, not clunky." },
];

function About() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <section className="relative overflow-hidden py-20">
        <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-[#ADDFF1] opacity-40 blur-3xl" />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="rounded-full border border-[#ADDFF1] bg-[#ADDFF1]/40 px-3 py-1 text-xs font-semibold text-[#003152]">Our mission</span>
          <h1 className="mt-4 font-display text-5xl font-bold text-[#003152] sm:text-6xl">
            Career coaching, decoded by AI.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            We're building the career copilot we wish existed when we were job-hunting — one that
            respects your time, sharpens your story, and shows you exactly what to do next.
          </p>
        </div>
      </section>

      <section className="bg-azure-soft py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:items-center">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80&auto=format&fit=crop"
            className="rounded-3xl shadow-2xl"
            alt=""
          />
          <div>
            <h2 className="font-display text-4xl font-bold text-[#003152]">Why we built this</h2>
            <p className="mt-4 text-slate-600">
              After watching friends spend weeks agonizing over resumes only to hear silence, we
              knew the industry needed a tool that felt less like an ATS grader and more like a
              trusted mentor. So we built one.
            </p>
            <p className="mt-3 text-slate-600">
              Ascend.ai reads your resume the way a senior hiring manager would, rehearses tough
              questions until they feel routine, and closes the loop with a clear plan for what to
              learn next.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl font-bold text-[#003152]">What we believe</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="rounded-2xl border border-azure-light/60 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="grid h-11 w-11 place-items-center rounded-xl azure-gradient text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-display text-lg font-semibold text-[#003152]">{v.t}</div>
                  <p className="mt-1 text-sm text-slate-600">{v.d}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-azure-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl font-bold text-[#003152]">The team</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">A small crew from product, ML, and design — obsessed with getting people hired.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m) => (
              <div key={m.name} className="overflow-hidden rounded-2xl bg-white shadow-md">
                <img src={m.img} alt={m.name} className="aspect-square w-full object-cover" />
                <div className="p-5">
                  <div className="font-display text-lg font-semibold text-[#003152]">{m.name}</div>
                  <div className="text-sm text-slate-500">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

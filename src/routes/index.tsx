import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight, ChevronLeft, ChevronRight, Star, Sparkles, FileSearch, FileEdit, Mic,
  Mail, Target, TrendingUp, CheckCircle2,
} from "lucide-react";
import { PublicNavbar } from "../components/layout/PublicNavbar";
import { PublicFooter } from "../components/layout/PublicFooter";
import { HomeEnhancedSections } from "../components/HomeEnhancedSections";
import { HERO_SLIDES, TESTIMONIALS, FEATURES } from "../lib/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ascend.ai — Your AI career copilot" },
      { name: "description", content: "Resume analysis, builder, mock interviews, cover letters and skill gap analysis in one platform." },
    ],
  }),
  component: Home,
});

const iconMap = { FileSearch, FileEdit, Mic, Mail, Target, TrendingUp } as const;

function useCounter(target: number, active: boolean, duration = 1500) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return v;
}

function Stat({ n, label, suffix = "" }: { n: number; label: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const v = useCounter(n, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-bold text-[#003152] sm:text-5xl">
        {v.toLocaleString()}{suffix}
      </div>
      <div className="mt-1 text-sm text-slate-600">{label}</div>
    </div>
  );
}

function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(t);
  }, [paused]);
  const s = HERO_SLIDES[i];
  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-[#ADDFF1] blur-3xl opacity-40" />
      <div className="relative overflow-hidden rounded-3xl border border-[#ADDFF1]/60 bg-white shadow-2xl">
        <div className="relative aspect-[4/3] w-full">
          {HERO_SLIDES.map((slide, idx) => (
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: idx === i ? 1 : 0, scale: idx === i ? 1 : 1.03 }}
              transition={{ duration: 0.8 }}
            />
          ))}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#003152]/40 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 rounded-xl border border-white/60 bg-white/85 px-3 py-2 shadow-lg backdrop-blur">
            <div className="text-[10px] uppercase tracking-widest text-slate-500">{s.stat.label}</div>
            <div className="font-display text-lg font-bold text-[#003152]">{s.stat.value}</div>
          </div>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setI((v) => (v - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="grid h-9 w-9 place-items-center rounded-full bg-azure-soft text-[#003152] hover:bg-[#ADDFF1]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-[#003152]" : "w-2 bg-[#ADDFF1]"}`}
              />
            ))}
          </div>
          <button
            onClick={() => setI((v) => (v + 1) % HERO_SLIDES.length)}
            className="grid h-9 w-9 place-items-center rounded-full bg-azure-soft text-[#003152] hover:bg-[#ADDFF1]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#ADDFF1] opacity-30 blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ADDFF1] bg-[#ADDFF1]/30 px-3 py-1 text-xs font-semibold text-[#003152]">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered · Career-first
            </span>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight text-[#003152] sm:text-6xl lg:text-[64px]">
              From resume<br />to offer —<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#003152] to-[#0a4a73]">on autopilot.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-600">
              Ascend.ai analyzes your resume, drafts tailored cover letters, runs realistic mock
              interviews, and shows you exactly what to learn next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#003152] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#0a4a73] hover:shadow-xl"
              >
                Get started <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center rounded-xl border border-[#003152] bg-[#ADDFF1] px-6 py-3 text-sm font-semibold text-[#003152] transition hover:bg-[#8fcbe8]"
              >
                Learn more
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-600">
              <div className="flex -space-x-2">
                {[47, 12, 32, 68].map((n) => (
                  <img key={n} src={`https://i.pravatar.cc/48?img=${n}`} className="h-8 w-8 rounded-full border-2 border-white" alt="" />
                ))}
              </div>
              <div><span className="font-semibold text-[#003152]">10,000+</span> careers accelerated</div>
            </div>
          </motion.div>
          <HeroSlider />
        </div>
      </section>

      {/* Features */}
      <section className="bg-azure-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold text-[#003152] sm:text-5xl">Every tool your career needs</h2>
            <p className="mt-4 text-slate-600">One platform. Every step from first draft to first day.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, idx) => {
              const Icon = iconMap[f.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img src={f.img} alt="" className="h-full w-full object-cover transition group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#003152]/60 to-transparent" />
                    <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white text-[#003152] shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-semibold text-[#003152]">{f.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&q=80&auto=format&fit=crop"
            alt="team"
            className="rounded-3xl shadow-2xl"
          />
          <div>
            <h2 className="font-display text-4xl font-bold text-[#003152]">How it works</h2>
            <div className="mt-8 space-y-6">
              {[
                { n: "01", t: "Upload or build your resume", d: "Drop your PDF, or build one from scratch with AI guidance." },
                { n: "02", t: "Get an ATS score & tailored feedback", d: "See missing keywords, strengths, and precise improvements." },
                { n: "03", t: "Practice, apply, land the offer", d: "Mock interviews, cover letters, and skill gap plans included." },
              ].map((s) => (
                <div key={s.n} className="flex gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl azure-gradient font-display text-sm font-bold text-white">
                    {s.n}
                  </div>
                  <div>
                    <div className="font-display text-lg font-semibold text-[#003152]">{s.t}</div>
                    <p className="text-sm text-slate-600">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-azure-soft py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center font-display text-4xl font-bold text-[#003152]">Loved by hire-worthy humans</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl bg-white p-6 shadow-md">
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt="" className="h-11 w-11 rounded-full" />
                  <div>
                    <div className="font-semibold text-[#003152]">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
                <div className="mt-3 flex">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-600">"{t.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced sections: marquee, showcase, process, stat highlights (animated WebGL background) */}
      <HomeEnhancedSections />


      {/* Stats */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
          <Stat n={10000} label="Resumes analyzed" suffix="+" />
          <Stat n={95} label="ATS pass rate" suffix="%" />
          <Stat n={4200} label="Interviews run" suffix="+" />
          <Stat n={87} label="Callback rate" suffix="%" />
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div
          className="relative overflow-hidden rounded-3xl azure-gradient p-10 text-white shadow-2xl sm:p-16"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #003152 0%, #0a4a73 100%), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=60')",
          }}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#ADDFF1] opacity-20 blur-3xl" />
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Ready to ascend?</h2>
          <p className="mt-3 max-w-xl text-white/80">Join thousands turning applications into offers with AI on their side.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#003152] transition hover:bg-[#ADDFF1]">
              Start free
            </Link>
            <Link to="/pricing" className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
              See plans
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/80">
            {["No credit card", "Cancel anytime", "GDPR-friendly"].map((t) => (
              <div key={t} className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#ADDFF1]" /> {t}</div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

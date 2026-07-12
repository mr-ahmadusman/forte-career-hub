import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Upload, Sparkles, Send, Trophy, Zap, ShieldCheck, Rocket, Brain,
} from "lucide-react";
import { AnimatedLinesBackground } from "./AnimatedLinesBackground";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ---------- Showcase gallery ----------
const SHOWCASE = [
  { title: "ATS-optimized resumes", img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=70&auto=format&fit=crop", tag: "Resume" },
  { title: "Realistic mock interviews", img: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=800&q=70&auto=format&fit=crop", tag: "Interview" },
  { title: "Tailored cover letters", img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=70&auto=format&fit=crop", tag: "Letters" },
  { title: "Skill gap roadmaps", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=70&auto=format&fit=crop", tag: "Growth" },
  { title: "Career analytics", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=70&auto=format&fit=crop", tag: "Insights" },
  { title: "AI-guided coaching", img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=70&auto=format&fit=crop", tag: "Coaching" },
];

function ShowcaseGallery() {
  return (
    <section className="relative overflow-hidden py-24">
      <AnimatedLinesBackground intensity={0.9} />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/70 via-white/40 to-white/80" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ADDFF1] bg-white/70 px-3 py-1 text-xs font-semibold text-[#003152] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Product showcase
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-[#003152] sm:text-5xl">
            Built for every moment of your search
          </h2>
          <p className="mt-3 text-slate-600">
            Six focused surfaces, one seamless workflow — powered by AI, tuned by career coaches.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SHOWCASE.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/60 shadow-lg backdrop-blur-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  loading="lazy"
                  alt={s.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003152]/70 via-[#003152]/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#003152]">
                  {s.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-[#003152]">{s.title}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Deep insights, faster iterations, real outcomes.
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- How-it-works with GSAP scroll-linked steps ----------
const STEPS = [
  { icon: Upload, title: "Upload", desc: "Drop your resume or start from a proven template." },
  { icon: Brain, title: "Analyze", desc: "AI scores your resume against real job descriptions." },
  { icon: Sparkles, title: "Refine", desc: "Get precise rewrites, keywords and formatting fixes." },
  { icon: Send, title: "Apply", desc: "Auto-generate cover letters and prep with mock interviews." },
  { icon: Trophy, title: "Land", desc: "Track offers and close the skill gaps that matter." },
];

function ProcessSection() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const track = trackRef.current;
    const root = rootRef.current;
    if (!track || !root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".process-step");
      const line = root.querySelector<HTMLElement>(".process-line-fill");

      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: track,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          },
        );
      }

      items.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative overflow-hidden bg-[#03192b] py-28 text-white">
      <AnimatedLinesBackground intensity={1.3} />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#03192b] via-[#03192b]/70 to-[#03192b]" />
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-[#ADDFF1] backdrop-blur">
            <Zap className="h-3.5 w-3.5" /> Process
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">
            From upload to offer in five steps
          </h2>
          <p className="mt-3 text-white/70">
            A guided, AI-assisted flow that adapts to your goals, target roles and timeline.
          </p>
        </div>

        <div ref={trackRef} className="relative mx-auto mt-16 max-w-3xl">
          {/* vertical line */}
          <div className="absolute left-5 top-2 bottom-2 hidden w-[2px] bg-white/10 sm:block" />
          <div className="process-line-fill absolute left-5 top-2 bottom-2 hidden w-[2px] bg-gradient-to-b from-[#ADDFF1] via-[#5EC7EE] to-[#003152] sm:block" />

          <div className="space-y-8">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="process-step relative flex gap-5 pl-0 sm:pl-16">
                  <div className="absolute left-0 top-0 hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#03192b] shadow-lg shadow-[#003152]/30 sm:flex">
                    <Icon className="h-5 w-5 text-[#ADDFF1]" />
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#ADDFF1]">STEP {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-white/70">{s.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Marquee ----------
const MARQUEE = [
  "Google", "Stripe", "Figma", "Notion", "Airbnb", "Vercel", "Linear",
  "OpenAI", "Shopify", "Cloudflare", "Datadog", "Anthropic",
];

function MarqueeStrip() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section className="relative overflow-hidden border-y border-[#ADDFF1]/40 bg-white py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
        Trusted by candidates hired at
      </p>
      <div className="marquee-track flex gap-12 whitespace-nowrap will-change-transform">
        {items.map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            className="font-display text-2xl font-bold text-[#003152]/70 transition hover:text-[#003152] sm:text-3xl"
          >
            {brand}
          </span>
        ))}
      </div>
      <style>{`
        .marquee-track { animation: marquee 32s linear infinite; }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </section>
  );
}

// ---------- Stat highlights with count-up ----------
function useCount(target: number, active: boolean, duration = 1600) {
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

const HIGHLIGHTS = [
  { icon: Rocket, n: 342, suffix: "%", label: "Avg. interview callback lift" },
  { icon: ShieldCheck, n: 98, suffix: "%", label: "ATS-parse success rate" },
  { icon: Brain, n: 27, suffix: "+", label: "AI models orchestrated" },
  { icon: Trophy, n: 12800, suffix: "+", label: "Offers accepted" },
];

function StatHighlights() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} className="relative overflow-hidden py-24">
      <AnimatedLinesBackground intensity={1.1} />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#e6f4fb] via-white/60 to-[#e6f4fb]" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-4xl font-bold text-[#003152] sm:text-5xl">
            Numbers that hire people
          </h2>
          <p className="mt-3 text-slate-600">
            Results measured across 90 days of active users across 40+ industries.
          </p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => {
            const Icon = h.icon;
            const val = useCount(h.n, inView);
            return (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-md backdrop-blur-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#ADDFF1]/40 blur-2xl transition group-hover:bg-[#ADDFF1]/60" />
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#003152] text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-5 font-display text-4xl font-bold text-[#003152] sm:text-5xl">
                    {val.toLocaleString()}{h.suffix}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{h.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function HomeEnhancedSections() {
  return (
    <>
      <MarqueeStrip />
      <ShowcaseGallery />
      <ProcessSection />
      <StatHighlights />
    </>
  );
}

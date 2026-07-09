export const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80&auto=format&fit=crop",
    alt: "Team collaborating on a career project",
    stat: { label: "ATS Score", value: "94%" },
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80&auto=format&fit=crop",
    alt: "Interview in progress",
    stat: { label: "Interviews", value: "3 done" },
  },
  {
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80&auto=format&fit=crop",
    alt: "Professional reviewing resume on laptop",
    stat: { label: "Match", value: "+42%" },
  },
  {
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80&auto=format&fit=crop",
    alt: "Confident candidate portrait",
    stat: { label: "Offers", value: "2 this week" },
  },
  {
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=80&auto=format&fit=crop",
    alt: "Career growth conversation",
    stat: { label: "Skill Gap", value: "closed 8" },
  },
];

export const TESTIMONIALS = [
  { name: "Priya Shah", role: "Product Designer @ Figma", quote: "The mock interviews felt uncomfortably real — in the best way. Landed my dream role in 3 weeks.", stars: 5, avatar: "https://i.pravatar.cc/120?img=47" },
  { name: "Marcus Chen", role: "SWE @ Stripe", quote: "Resume analyzer pointed out gaps I never noticed. My callback rate 3x'd overnight.", stars: 5, avatar: "https://i.pravatar.cc/120?img=12" },
  { name: "Elena Rossi", role: "PM @ Notion", quote: "The cover letters sound like me, not a template. Cannot recommend enough.", stars: 5, avatar: "https://i.pravatar.cc/120?img=32" },
  { name: "Jordan Blake", role: "Data Scientist @ Airbnb", quote: "Skill gap analysis mapped exactly what to learn for my target role. Chef's kiss.", stars: 5, avatar: "https://i.pravatar.cc/120?img=68" },
];

export const RECENT_ACTIVITY = [
  { id: 1, action: "Resume analyzed", detail: "Senior Frontend Engineer @ Vercel", date: "2h ago", status: "success" },
  { id: 2, action: "Mock interview", detail: "Behavioral round · Product Manager", date: "Yesterday", status: "success" },
  { id: 3, action: "Cover letter generated", detail: "Growth Engineer @ Linear", date: "2d ago", status: "success" },
  { id: 4, action: "Skill gap report", detail: "Data Scientist path", date: "3d ago", status: "info" },
  { id: 5, action: "Resume analyzed", detail: "Full-Stack Engineer @ Stripe", date: "5d ago", status: "warning" },
];

export const SCORE_TREND = [
  { date: "W1", score: 62 }, { date: "W2", score: 68 }, { date: "W3", score: 71 },
  { date: "W4", score: 74 }, { date: "W5", score: 78 }, { date: "W6", score: 82 },
  { date: "W7", score: 85 }, { date: "W8", score: 88 },
];

export const FEATURES = [
  { title: "Resume Analyzer", desc: "ATS-grade scoring with keyword and structure feedback.", icon: "FileSearch", img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80&auto=format&fit=crop" },
  { title: "Resume Builder", desc: "Draft, refine, and export polished resumes with live AI edits.", icon: "FileEdit", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop" },
  { title: "Mock Interview AI", desc: "Role-specific practice with per-question feedback.", icon: "Mic", img: "https://images.unsplash.com/photo-1573497019418-b400bb3ab074?w=800&q=80&auto=format&fit=crop" },
  { title: "Cover Letter Generator", desc: "Instantly tailored, on-brand cover letters.", icon: "Mail", img: "https://images.unsplash.com/photo-1517960413843-0aee8e2b3285?w=800&q=80&auto=format&fit=crop" },
  { title: "Skill Gap Analysis", desc: "See exactly what to learn to land the role.", icon: "Target", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80&auto=format&fit=crop" },
  { title: "Career Insights", desc: "Trends and salary benchmarks by role and region.", icon: "TrendingUp", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop" },
];

export const SKILL_GAP_ROWS = [
  { yours: "React", required: "React", status: "have" },
  { yours: "TypeScript", required: "TypeScript", status: "have" },
  { yours: "Node.js", required: "Node.js", status: "have" },
  { yours: "REST", required: "GraphQL", status: "missing" },
  { yours: "SQL", required: "SQL", status: "have" },
  { yours: "-", required: "Kubernetes", status: "missing" },
  { yours: "AWS S3", required: "AWS Lambda + IAM", status: "missing" },
  { yours: "Jest", required: "Playwright", status: "missing" },
  { yours: "Redux", required: "Zustand", status: "have" },
  { yours: "-", required: "System Design", status: "missing" },
];

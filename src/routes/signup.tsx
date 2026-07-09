import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — Ascend.ai" },
      { name: "description", content: "Create your Ascend.ai account and land your next role." },
    ],
  }),
  component: Signup,
});

function passwordStrength(p: string) {
  let s = 0;
  if (p.length >= 8) s++;
  if (/[A-Z]/.test(p)) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s; // 0-4
}

function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState<"user" | "admin">("user");
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const strength = useMemo(() => passwordStrength(password), [password]);
  const strengthLabel = ["Too weak", "Weak", "Okay", "Strong", "Excellent"][strength];
  const strengthColor = ["#ef4444", "#f97316", "#f59e0b", "#10b981", "#059669"][strength];

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name) errs.name = "Name required";
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Valid email required";
    if (password.length < 6) errs.password = "At least 6 characters";
    if (password !== confirm) errs.confirm = "Passwords don't match";
    setErr(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      const user = await signup({ name, email, password, role });
      toast.success("Account created 🎉");
      navigate({ to: user.role === "admin" ? "/admin/dashboard" : "/dashboard" });
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden azure-gradient lg:block">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(500px 260px at 70% 30%, rgba(173,223,241,0.5), transparent 60%)" }} />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#ADDFF1] text-[#003152]"><Sparkles className="h-4 w-4" /></span>
            Ascend.ai
          </Link>
          <div>
            <h1 className="font-display text-5xl font-bold leading-tight">Start free.<br />Land offers.</h1>
            <p className="mt-4 text-white/80">Everything you need to move from application to acceptance — in one calm interface.</p>
            <ul className="mt-8 space-y-2 text-sm">
              {["ATS-grade resume analyzer", "Realistic mock interviews", "AI cover letters that sound like you", "Personal skill gap plans"].map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-[#ADDFF1]" /> {f}</li>
              ))}
            </ul>
          </div>
          <div className="text-xs text-white/60">© {new Date().getFullYear()} Ascend.ai</div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <h2 className="font-display text-3xl font-bold text-[#003152]">Create account</h2>
          <p className="mt-1 text-sm text-slate-600">
            Already a member? <Link to="/login" className="font-semibold text-[#003152] underline">Log in</Link>
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Full name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]" placeholder="Jane Doe" />
              {err.name && <p className="mt-1 text-xs text-red-600">{err.name}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]" placeholder="you@work.com" />
              {err.email && <p className="mt-1 text-xs text-red-600">{err.email}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#003152]">Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]" placeholder="••••••••" />
                {password && (
                  <div className="mt-1.5">
                    <div className="h-1 overflow-hidden rounded bg-slate-100">
                      <div className="h-full transition-all" style={{ width: `${(strength / 4) * 100}%`, background: strengthColor }} />
                    </div>
                    <div className="mt-1 text-[11px]" style={{ color: strengthColor }}>{strengthLabel}</div>
                  </div>
                )}
                {err.password && <p className="mt-1 text-xs text-red-600">{err.password}</p>}
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-[#003152]">Confirm</label>
                <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]" placeholder="••••••••" />
                {err.confirm && <p className="mt-1 text-xs text-red-600">{err.confirm}</p>}
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value as "user" | "admin")} className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]">
                <option value="user">Job seeker</option>
                <option value="admin">Admin (demo)</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#003152] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a4a73] disabled:opacity-70"
            >
              {loading ? "Creating..." : (<>Create account <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></>)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

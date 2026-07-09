import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — Ascend.ai" },
      { name: "description", content: "Log in to your Ascend.ai career copilot." },
    ],
  }),
  component: Login,
});

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<{ email?: string; password?: string }>({});

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: typeof err = {};
    if (!email) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Enter a valid email";
    if (!password) errs.password = "Password is required";
    setErr(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      const user = await login({ email, password });
      toast.success(`Welcome back, ${user.name}`);
      navigate({ to: user.role === "admin" ? "/admin/dashboard" : "/dashboard" });
    } catch {
      toast.error("Invalid credentials. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden azure-gradient lg:block">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: "radial-gradient(600px 300px at 30% 30%, rgba(173,223,241,0.6), transparent 60%)" }}
        />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#ADDFF1] text-[#003152]"><Sparkles className="h-4 w-4" /></span>
            Ascend.ai
          </Link>
          <div>
            <h1 className="font-display text-5xl font-bold leading-tight">Welcome back. Your career copilot missed you.</h1>
            <p className="mt-4 text-white/80">Pick up where you left off — sharpen your resume, run another mock interview, or send that cover letter.</p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <img src="https://i.pravatar.cc/64?img=32" className="h-11 w-11 rounded-full" alt="" />
              <div>
                <div className="font-semibold">Elena Rossi</div>
                <div className="text-sm text-white/80">"Went from zero callbacks to 3 offers in a month."</div>
              </div>
            </div>
          </div>
          <div className="text-xs text-white/60">© {new Date().getFullYear()} Ascend.ai</div>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-[#003152]">
              <span className="grid h-8 w-8 place-items-center rounded-lg azure-gradient text-white"><Sparkles className="h-4 w-4" /></span>
              Ascend.ai
            </Link>
          </div>
          <h2 className="font-display text-3xl font-bold text-[#003152]">Log in</h2>
          <p className="mt-1 text-sm text-slate-600">
            No account? <Link to="/signup" className="font-semibold text-[#003152] underline">Sign up free</Link>
          </p>
          <p className="mt-3 rounded-lg bg-azure-soft px-3 py-2 text-xs text-slate-600">
            Demo: any email works. Emails starting with <span className="font-mono font-semibold">admin</span> log in as admin.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]"
                placeholder="you@work.com"
              />
              {err.email && <p className="mt-1 text-xs text-red-600">{err.email}</p>}
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Password</label>
              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-azure-light bg-white px-4 py-3 pr-11 text-sm outline-none focus:border-[#003152] focus:ring-2 focus:ring-[#ADDFF1]"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {err.password && <p className="mt-1 text-xs text-red-600">{err.password}</p>}
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded" />
                Remember me
              </label>
              <a href="#" className="font-semibold text-[#003152]">Forgot password?</a>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#003152] px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#0a4a73] disabled:opacity-70"
            >
              {loading ? "Logging in..." : (<>Log in <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></>)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

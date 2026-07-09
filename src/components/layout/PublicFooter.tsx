import { Link } from "@tanstack/react-router";
import { Sparkles, Twitter, Linkedin, Github, Mail } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#003152] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(600px 240px at 15% 20%, rgba(173,223,241,0.35), transparent 60%), radial-gradient(500px 200px at 90% 80%, rgba(173,223,241,0.2), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ADDFF1] text-[#003152]">
              <Sparkles className="h-4 w-4" />
            </span>
            Ascend.ai
          </Link>
          <p className="mt-3 text-sm text-white/70">Your AI career copilot — from resume to offer.</p>
          <div className="mt-5 flex gap-3">
            {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 hover:bg-[#ADDFF1] hover:text-[#003152]">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-[#ADDFF1]">Product</div>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><a href="#">Changelog</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-[#ADDFF1]">Company</div>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Terms</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-[#ADDFF1]">Newsletter</div>
          <p className="text-sm text-white/70">Career tips, product news. Once a week.</p>
          <form className="mt-3 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="you@work.com"
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/50 outline-none focus:border-[#ADDFF1]"
            />
            <button className="rounded-lg bg-[#ADDFF1] px-3 py-2 text-sm font-semibold text-[#003152] hover:bg-[#8fcbe8]">Join</button>
          </form>
        </div>
      </div>
      <div className="relative border-t border-white/10 px-6 py-5 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Ascend.ai — Built for careers on the rise.
      </div>
    </footer>
  );
}

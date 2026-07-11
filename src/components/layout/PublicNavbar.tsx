import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
];

export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const { isAuthenticated, user } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 120 && y > lastY.current) setHidden(true);
      else setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 will-change-transform ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "border-azure-light/40 bg-white/70 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-white/85 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-[#003152]">
          <span className="grid h-8 w-8 place-items-center rounded-lg azure-gradient text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          Ascend<span className="text-azure-light-hover">.ai</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition ${
                pathname === l.to ? "text-[#003152]" : "text-slate-600 hover:text-[#003152]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <Link
              to={user?.role === "admin" ? "/admin/dashboard" : "/dashboard"}
              className="rounded-lg bg-[#003152] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0a4a73]"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-[#003152] hover:opacity-80">
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-[#003152] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0a4a73] hover:shadow-lg"
              >
                Get started
              </Link>
            </>
          )}
        </div>
        <button
          className="rounded-md p-2 text-[#003152] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-azure-light/40 bg-white md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-azure-soft"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link to="/login" onClick={() => setOpen(false)} className="flex-1 rounded-lg border border-[#003152] px-3 py-2 text-center text-sm font-semibold text-[#003152]">Log in</Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="flex-1 rounded-lg bg-[#003152] px-3 py-2 text-center text-sm font-semibold text-white">Sign up</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

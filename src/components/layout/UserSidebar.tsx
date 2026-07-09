import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FileSearch, FileEdit, Mic, Mail, Target, User as UserIcon,
  LogOut, Menu, X, Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/resume-analyzer", label: "Resume Analyzer", icon: FileSearch },
  { to: "/resume-builder", label: "Resume Builder", icon: FileEdit },
  { to: "/mock-interview", label: "Mock Interview", icon: Mic },
  { to: "/cover-letter", label: "Cover Letter", icon: Mail },
  { to: "/skill-gap", label: "Skill Gap", icon: Target },
  { to: "/profile", label: "Profile", icon: UserIcon },
];

export function UserSidebar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const nav = (
    <nav className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-2 px-5 py-5 font-display text-lg font-bold text-white">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ADDFF1] text-[#003152]">
          <Sparkles className="h-4 w-4" />
        </span>
        Ascend.ai
      </Link>
      <div className="mt-2 flex-1 space-y-1 overflow-y-auto px-3">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#ADDFF1] text-[#003152] shadow-md"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </div>
      <div className="border-t border-white/10 p-3">
        <div className="flex items-center gap-3 rounded-lg bg-white/5 p-2">
          <img src={user?.avatar} alt="" className="h-9 w-9 rounded-full border border-white/20" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-white">{user?.name}</div>
            <div className="truncate text-xs text-white/60">{user?.email}</div>
          </div>
          <button onClick={logout} className="grid h-8 w-8 place-items-center rounded-md text-white/70 hover:bg-white/10 hover:text-white" title="Log out">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <>
      <button
        className="fixed left-4 top-4 z-40 rounded-lg bg-[#003152] p-2 text-white shadow-lg lg:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>
      <aside className="hidden w-64 shrink-0 bg-[#003152] lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72 bg-[#003152]">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-white">
              <X className="h-5 w-5" />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}

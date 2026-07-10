import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Users, Briefcase, BarChart3, UserCog, LogOut, Menu, X, Zap } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const items = [
  { to: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/users", label: "Manage Users", icon: Users },
  { to: "/admin/job-roles", label: "Job Roles", icon: Briefcase },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/profile", label: "Profile", icon: UserCog },
];

export function AdminSidebar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const nav = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#02F5A1] text-[#07191E] shadow-[0_0_24px_-4px_rgba(2,245,161,0.6)]">
          <Zap className="h-4 w-4" />
        </span>
        <div>
          <div className="font-display text-sm font-bold text-[#E6FDF6]">Ascend Admin</div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#8FB5AE]">console v1.4</div>
        </div>
      </div>
      <div className="mt-2 flex-1 space-y-1 overflow-y-auto px-3">
        {items.map((it) => {
          const active = pathname === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              onClick={() => setOpen(false)}
              className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#02F5A1]/10 text-[#02F5A1]"
                  : "text-[#8FB5AE] hover:bg-white/5 hover:text-[#E6FDF6]"
              }`}
            >
              {active && <span className="absolute left-0 h-6 w-0.5 rounded-r bg-[#02F5A1]" />}
              <Icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </div>
      <div className="border-t border-[#1C3A40] p-3">
        <div className="flex items-center gap-3 rounded-lg bg-[#0F2A2F] p-2">
          <img src={user?.avatar} alt="" className="h-9 w-9 rounded-full border border-[#1C3A40]" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-[#E6FDF6]">{user?.name}</div>
            <div className="truncate text-xs text-[#8FB5AE]">Admin</div>
          </div>
          <button onClick={logout} className="grid h-8 w-8 place-items-center rounded-md text-[#8FB5AE] hover:bg-white/5 hover:text-[#F5474E]">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        className="fixed left-4 top-4 z-40 rounded-lg border border-[#1C3A40] bg-[#0F2A2F] p-2 text-[#02F5A1] shadow lg:hidden"
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>
      <aside className="hidden w-64 shrink-0 border-r border-[#1C3A40] bg-[#07191E] lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72 border-r border-[#1C3A40] bg-[#07191E]">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 text-[#8FB5AE]">
              <X className="h-5 w-5" />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}

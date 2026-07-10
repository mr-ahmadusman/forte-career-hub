import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Camera, Shield, KeyRound, Bell, AlertTriangle, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const Route = createFileRoute("/_admin/admin/profile")({
  component: AdminProfile,
});

function AdminProfile() {
  const { user, updateUser, logout } = useAuth();
  const [preview, setPreview] = useState(user?.avatar || "");
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [title, setTitle] = useState("Platform Administrator");
  const [bio, setBio] = useState("Overseeing Ascend.ai operations, users and analytics.");
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [notif, setNotif] = useState({ signups: true, reports: true, security: true, digest: false });
  const [showConfirm, setShowConfirm] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function onPic(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setPreview(URL.createObjectURL(f));
    toast.success("Photo updated");
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateUser({ name, email, avatar: preview });
    toast.success("Admin profile saved");
  }

  function savePw(e: React.FormEvent) {
    e.preventDefault();
    if (!pw.current || !pw.next) return toast.error("Fill both password fields");
    if (pw.next !== pw.confirm) return toast.error("Passwords don't match");
    toast.success("Password changed");
    setPw({ current: "", next: "", confirm: "" });
  }

  const inputCls =
    "w-full rounded-xl border border-[#1C3A40] bg-[#07191E] px-4 py-2.5 text-sm text-[#E6FDF6] placeholder:text-[#4F7A73] focus:border-[#02F5A1] focus:outline-none focus:ring-2 focus:ring-[#02F5A1]/20";
  const cardCls = "rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6 shadow-[0_0_40px_-24px_rgba(2,245,161,0.4)]";
  const btnPrimary =
    "inline-flex items-center gap-2 rounded-xl bg-[#02F5A1] px-5 py-2.5 text-sm font-semibold text-[#07191E] shadow-[0_0_24px_-6px_rgba(2,245,161,0.7)] hover:bg-[#0affb3] transition";

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-[#02F5A1]">console › profile</div>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#E6FDF6]">Admin Profile</h1>
        <p className="text-sm text-[#8FB5AE]">Manage your admin identity, credentials and preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Identity card */}
        <div className={cardCls}>
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="absolute -inset-2 rounded-full bg-[#02F5A1]/20 blur-xl" />
              <img
                src={preview}
                alt=""
                className="relative h-32 w-32 rounded-full border-4 border-[#02F5A1]/40 object-cover"
              />
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-[#02F5A1] text-[#07191E] shadow-lg hover:bg-[#0affb3]"
              >
                <Camera className="h-4 w-4" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={onPic} className="hidden" />
            </div>
            <div className="mt-4 font-display text-lg font-bold text-[#E6FDF6]">{name || "Admin"}</div>
            <div className="text-xs text-[#8FB5AE]">{email}</div>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#02F5A1]/40 bg-[#02F5A1]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#02F5A1]">
              <Shield className="h-3 w-3" /> Super admin
            </span>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => fileRef.current?.click()}
                className="rounded-lg bg-[#02F5A1]/15 px-3 py-1.5 text-xs font-semibold text-[#02F5A1] hover:bg-[#02F5A1]/25"
              >
                Change photo
              </button>
              <button
                onClick={() => setPreview("")}
                className="rounded-lg border border-[#F5474E]/40 bg-[#F5474E]/10 px-3 py-1.5 text-xs font-semibold text-[#F5474E] hover:bg-[#F5474E]/20"
              >
                Remove
              </button>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#1C3A40] pt-4 text-center">
            {[["1.2K", "Users"], ["48", "Actions"], ["12d", "Uptime"]].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-[#07191E] p-2.5">
                <div className="font-mono text-lg font-bold text-[#02F5A1]">{v}</div>
                <div className="text-[10px] uppercase tracking-widest text-[#8FB5AE]">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Account details */}
        <form onSubmit={saveProfile} className={`${cardCls} lg:col-span-2`}>
          <h2 className="font-display text-lg font-semibold text-[#E6FDF6]">Account info</h2>
          <p className="text-xs text-[#8FB5AE]">Public identity across the admin console.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#8FB5AE]">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#8FB5AE]">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#8FB5AE]">Job title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#8FB5AE]">Timezone</label>
              <select className={inputCls} defaultValue="UTC">
                <option>UTC</option><option>PST</option><option>EST</option><option>IST</option><option>CET</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-[#8FB5AE]">Bio</label>
              <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className={inputCls} />
            </div>
          </div>
          <button className={`mt-5 ${btnPrimary}`}>Save changes</button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Password */}
        <form onSubmit={savePw} className={cardCls}>
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-[#02F5A1]" />
            <h2 className="font-display text-lg font-semibold text-[#E6FDF6]">Change password</h2>
          </div>
          <p className="text-xs text-[#8FB5AE]">Use at least 12 characters with a symbol.</p>
          <div className="mt-4 space-y-3">
            <input type="password" placeholder="Current password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} className={inputCls} />
            <input type="password" placeholder="New password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className={inputCls} />
            <input type="password" placeholder="Confirm new password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className={inputCls} />
          </div>
          <button className={`mt-4 ${btnPrimary}`}>Update password</button>
        </form>

        {/* Notifications */}
        <div className={cardCls}>
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-[#02F5A1]" />
            <h2 className="font-display text-lg font-semibold text-[#E6FDF6]">Notifications</h2>
          </div>
          <p className="text-xs text-[#8FB5AE]">Choose what pings your inbox.</p>
          <div className="mt-4 space-y-2">
            {[
              ["signups", "New user signups"],
              ["reports", "Weekly analytics report"],
              ["security", "Security & login alerts"],
              ["digest", "Daily activity digest"],
            ].map(([k, l]) => {
              const key = k as keyof typeof notif;
              const on = notif[key];
              return (
                <label key={k} className="flex cursor-pointer items-center justify-between rounded-xl border border-[#1C3A40] bg-[#07191E] px-4 py-3">
                  <span className="text-sm text-[#E6FDF6]">{l}</span>
                  <button
                    type="button"
                    onClick={() => setNotif({ ...notif, [key]: !on })}
                    className={`relative h-6 w-11 rounded-full transition ${on ? "bg-[#02F5A1]" : "bg-[#1C3A40]"}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${on ? "left-5" : "left-0.5"}`} />
                  </button>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="rounded-2xl border-2 border-[#F5474E]/40 bg-[#F5474E]/5 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F5474E]/20 text-[#F5474E]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F5474E]">Danger zone</h3>
              <p className="text-sm text-[#F5474E]/80">Sign out from all admin sessions or revoke this account.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={logout}
              className="inline-flex items-center gap-1 rounded-xl border border-[#F5474E]/40 bg-transparent px-4 py-2 text-sm font-semibold text-[#F5474E] hover:bg-[#F5474E]/10"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
            <button
              onClick={() => setShowConfirm(true)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#F5474E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ff5f66]"
            >
              Revoke admin
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#F5474E]/50 bg-[#0F2A2F] p-6 shadow-2xl">
            <h3 className="font-display text-lg font-semibold text-[#F5474E]">Revoke admin access?</h3>
            <p className="mt-2 text-sm text-[#8FB5AE]">You'll be logged out immediately and lose console access until re-provisioned.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setShowConfirm(false)} className="rounded-lg border border-[#1C3A40] bg-transparent px-4 py-2 text-sm font-semibold text-[#E6FDF6] hover:bg-white/5">Cancel</button>
              <button onClick={() => { toast.success("Admin revoked"); setShowConfirm(false); logout(); }} className="rounded-lg bg-[#F5474E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#ff5f66]">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Camera, Trash2, AlertTriangle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export const Route = createFileRoute("/_user/profile")({
  component: Profile,
});

function Profile() {
  const { user, updateUser, logout } = useAuth();
  const [preview, setPreview] = useState(user?.avatar || "");
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [showConfirm, setShowConfirm] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function onPic(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setPreview(url);
    toast.success("Photo updated");
  }

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateUser({ name, email, avatar: preview });
    toast.success("Profile saved");
  }

  function savePw(e: React.FormEvent) {
    e.preventDefault();
    if (!pw.current || !pw.next) return toast.error("Fill both password fields");
    if (pw.next !== pw.confirm) return toast.error("New passwords don't match");
    toast.success("Password changed");
    setPw({ current: "", next: "", confirm: "" });
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-[#003152]">Profile</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <div className="flex flex-col items-center">
            <div className="relative">
              <img src={preview} alt="" className="h-32 w-32 rounded-full border-4 border-[#ADDFF1] object-cover" />
              <button onClick={() => fileRef.current?.click()} className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-[#003152] text-white shadow-lg hover:bg-[#0a4a73]">
                <Camera className="h-4 w-4" />
              </button>
              <input ref={fileRef} type="file" accept="image/*" onChange={onPic} className="hidden" />
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => fileRef.current?.click()} className="rounded-lg bg-[#ADDFF1] px-3 py-1.5 text-xs font-semibold text-[#003152] hover:bg-[#8fcbe8]">Change</button>
              <button onClick={() => setPreview("")} className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">Remove</button>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center">
            {[["12", "Resumes"], ["7", "Interviews"], ["82%", "Avg ATS"]].map(([v, l]) => (
              <div key={l} className="rounded-xl bg-azure-soft p-3">
                <div className="font-display text-xl font-bold text-[#003152]">{v}</div>
                <div className="text-[10px] uppercase text-slate-500">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={saveProfile} className="rounded-2xl bg-white p-6 shadow-md lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-[#003152]">Account info</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-semibold text-[#003152]">Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
            </div>
          </div>
          <button className="mt-5 rounded-xl bg-[#003152] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a4a73]">Save changes</button>
        </form>
      </div>

      <form onSubmit={savePw} className="rounded-2xl bg-white p-6 shadow-md">
        <h2 className="font-display text-lg font-semibold text-[#003152]">Change password</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <input type="password" placeholder="Current password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} className="rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
          <input type="password" placeholder="New password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} className="rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
          <input type="password" placeholder="Confirm new" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} className="rounded-xl border border-azure-light bg-white px-4 py-2.5 text-sm" />
        </div>
        <button className="mt-5 rounded-xl bg-[#003152] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a4a73]">Update password</button>
      </form>

      <div className="rounded-2xl border-2 border-red-200 bg-red-50/60 p-6 shadow-md">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red-100 text-red-700">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-display text-lg font-semibold text-red-800">Danger zone</h3>
            <p className="text-sm text-red-700">Delete your account and all associated data. This cannot be undone.</p>
          </div>
          <button onClick={() => setShowConfirm(true)} className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            <Trash2 className="h-4 w-4" /> Delete account
          </button>
        </div>
      </div>

      {showConfirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-display text-lg font-semibold text-red-700">Delete this account?</h3>
            <p className="mt-2 text-sm text-slate-600">This will erase your resumes, interviews, and cover letters. There's no undo.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setShowConfirm(false)} className="rounded-lg border border-azure-light bg-white px-4 py-2 text-sm font-semibold text-[#003152]">Cancel</button>
              <button onClick={() => { toast.success("Account deleted"); setShowConfirm(false); logout(); }} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Confirm delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

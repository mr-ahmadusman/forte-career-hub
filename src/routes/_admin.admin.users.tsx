import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Search, Trash2, Ban, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { adminApi, type AdminUser } from "../api/adminApi";

export const Route = createFileRoute("/_admin/admin/users")({
  component: ManageUsers,
});

function ManageUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | "active" | "blocked">("all");
  const [page, setPage] = useState(1);
  const [confirm, setConfirm] = useState<AdminUser | null>(null);
  const perPage = 8;

  useEffect(() => {
    adminApi.getUsers().then(setUsers);
  }, []);

  const filtered = useMemo(
    () =>
      users.filter((u) => {
        const okQ = !q || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase());
        const okS = status === "all" || u.status === status;
        return okQ && okS;
      }),
    [users, q, status],
  );
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  function toggle(u: AdminUser) {
    setUsers((x) => x.map((r) => (r.id === u.id ? { ...r, status: r.status === "active" ? "blocked" : "active" } : r)));
    toast.success(`${u.name} ${u.status === "active" ? "blocked" : "unblocked"}`);
  }
  function del(u: AdminUser) {
    setUsers((x) => x.filter((r) => r.id !== u.id));
    setConfirm(null);
    toast.success(`${u.name} deleted`);
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-xs uppercase tracking-widest text-[#02F5A1]">console › users</div>
        <h1 className="mt-1 font-display text-3xl font-bold text-[#E6FDF6]">Manage Users</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8FB5AE]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or email..." className="w-full rounded-xl border border-[#1C3A40] bg-[#0F2A2F] px-9 py-2.5 text-sm text-[#E6FDF6] placeholder:text-[#8FB5AE]/70 outline-none focus:border-[#02F5A1]" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)} className="rounded-xl border border-[#1C3A40] bg-[#0F2A2F] px-4 py-2.5 text-sm text-[#E6FDF6] outline-none focus:border-[#02F5A1]">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1C3A40] bg-[#0F2A2F]">
        <table className="w-full text-sm">
          <thead className="bg-[#07191E] text-left text-xs uppercase tracking-widest text-[#8FB5AE]">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Join date</th>
              <th className="px-4 py-3">Resumes</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-[#8FB5AE]">No users match your filter.</td></tr>
            )}
            {slice.map((u) => (
              <tr key={u.id} className="border-t border-[#1C3A40] hover:bg-white/5">
                <td className="px-4 py-3 font-semibold text-[#E6FDF6]">{u.name}</td>
                <td className="px-4 py-3 text-[#8FB5AE]">{u.email}</td>
                <td className="px-4 py-3 font-mono text-[#8FB5AE]">{u.joinDate}</td>
                <td className="px-4 py-3 font-mono text-[#02F5A1]">{u.resumesAnalyzed}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${u.status === "active" ? "bg-[#02F5A1]/15 text-[#02F5A1]" : "bg-[#F5474E]/15 text-[#F5474E]"}`}>{u.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => toggle(u)} className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${u.status === "active" ? "border-[#F5474E]/30 text-[#F5474E] hover:bg-[#F5474E]/10" : "border-[#02F5A1]/30 text-[#02F5A1] hover:bg-[#02F5A1]/10"}`}>
                      {u.status === "active" ? (<><Ban className="h-3 w-3" /> Block</>) : (<><CheckCircle className="h-3 w-3" /> Unblock</>)}
                    </button>
                    <button onClick={() => setConfirm(u)} className="inline-flex items-center gap-1 rounded-lg border border-[#F5474E]/30 px-2.5 py-1 text-xs font-semibold text-[#F5474E] hover:bg-[#F5474E]/10">
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-[#1C3A40] px-4 py-3 text-xs text-[#8FB5AE]">
          <div>Showing {slice.length} of {filtered.length}</div>
          <div className="flex items-center gap-2">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)} className="grid h-7 w-7 place-items-center rounded-md border border-[#1C3A40] hover:bg-white/5 disabled:opacity-40"><ChevronLeft className="h-3 w-3" /></button>
            <div className="font-mono">{page} / {pages}</div>
            <button disabled={page === pages} onClick={() => setPage((p) => p + 1)} className="grid h-7 w-7 place-items-center rounded-md border border-[#1C3A40] hover:bg-white/5 disabled:opacity-40"><ChevronRight className="h-3 w-3" /></button>
          </div>
        </div>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
            <h3 className="font-display text-lg font-semibold text-[#F5474E]">Delete {confirm.name}?</h3>
            <p className="mt-2 text-sm text-[#8FB5AE]">This removes their data permanently.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setConfirm(null)} className="rounded-lg border border-[#1C3A40] px-4 py-2 text-sm font-semibold text-[#E6FDF6]">Cancel</button>
              <button onClick={() => del(confirm)} className="rounded-lg bg-[#F5474E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#e13a41]">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

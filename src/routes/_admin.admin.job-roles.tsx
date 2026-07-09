import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { adminApi, type JobRole } from "../api/adminApi";

export const Route = createFileRoute("/_admin/admin/job-roles")({
  component: ManageJobRoles,
});

function ManageJobRoles() {
  const [roles, setRoles] = useState<JobRole[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<JobRole | null>(null);
  const [confirm, setConfirm] = useState<JobRole | null>(null);
  const [form, setForm] = useState({ name: "", category: "", description: "" });

  useEffect(() => {
    adminApi.manageJobRoles().then(setRoles);
  }, []);

  function openAdd() { setEditing(null); setForm({ name: "", category: "", description: "" }); setOpen(true); }
  function openEdit(r: JobRole) { setEditing(r); setForm({ name: r.name, category: r.category, description: r.description }); setOpen(true); }
  function save() {
    if (!form.name || !form.category) return toast.error("Name and category required");
    if (editing) {
      setRoles((x) => x.map((r) => (r.id === editing.id ? { ...r, ...form } : r)));
      toast.success("Role updated");
    } else {
      setRoles((x) => [...x, { id: "j" + Math.random().toString(36).slice(2, 6), questionsCount: 12, ...form }]);
      toast.success("Role added");
    }
    setOpen(false);
  }
  function del(r: JobRole) { setRoles((x) => x.filter((y) => y.id !== r.id)); toast.success(`${r.name} removed`); setConfirm(null); }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#02F5A1]">console › job-roles</div>
          <h1 className="mt-1 font-display text-3xl font-bold text-[#E6FDF6]">Manage Job Roles</h1>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-1.5 rounded-xl bg-[#02F5A1] px-4 py-2.5 text-sm font-bold text-[#07191E] shadow-[0_0_24px_-8px_rgba(2,245,161,0.7)] transition hover:brightness-110">
          <Plus className="h-4 w-4" /> Add role
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1C3A40] bg-[#0F2A2F]">
        <table className="w-full text-sm">
          <thead className="bg-[#07191E] text-left text-xs uppercase tracking-widest text-[#8FB5AE]">
            <tr>
              <th className="px-4 py-3">Role name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Questions</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((r) => (
              <tr key={r.id} className="border-t border-[#1C3A40] hover:bg-white/5">
                <td className="px-4 py-3 font-semibold text-[#E6FDF6]">{r.name}</td>
                <td className="px-4 py-3"><span className="rounded-full bg-[#02F5A1]/10 px-2.5 py-0.5 text-xs font-semibold text-[#02F5A1]">{r.category}</span></td>
                <td className="px-4 py-3 font-mono text-[#02F5A1]">{r.questionsCount}</td>
                <td className="px-4 py-3 text-[#8FB5AE]">{r.description}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => openEdit(r)} className="inline-flex items-center gap-1 rounded-lg border border-[#1C3A40] px-2.5 py-1 text-xs font-semibold text-[#E6FDF6] hover:bg-white/5">
                      <Edit2 className="h-3 w-3" /> Edit
                    </button>
                    <button onClick={() => setConfirm(r)} className="inline-flex items-center gap-1 rounded-lg border border-[#F5474E]/30 px-2.5 py-1 text-xs font-semibold text-[#F5474E] hover:bg-[#F5474E]/10">
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
            <h3 className="font-display text-lg font-semibold text-[#E6FDF6]">{editing ? "Edit role" : "Add new role"}</h3>
            <div className="mt-4 space-y-3">
              <input placeholder="Role name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-[#1C3A40] bg-[#07191E] px-4 py-2.5 text-sm text-[#E6FDF6] outline-none focus:border-[#02F5A1]" />
              <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-[#1C3A40] bg-[#07191E] px-4 py-2.5 text-sm text-[#E6FDF6] outline-none focus:border-[#02F5A1]" />
              <textarea rows={4} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full resize-none rounded-xl border border-[#1C3A40] bg-[#07191E] px-4 py-2.5 text-sm text-[#E6FDF6] outline-none focus:border-[#02F5A1]" />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="rounded-lg border border-[#1C3A40] px-4 py-2 text-sm font-semibold text-[#E6FDF6]">Cancel</button>
              <button onClick={save} className="rounded-lg bg-[#02F5A1] px-4 py-2 text-sm font-bold text-[#07191E] hover:brightness-110">{editing ? "Save" : "Add"}</button>
            </div>
          </div>
        </div>
      )}
      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#1C3A40] bg-[#0F2A2F] p-6">
            <h3 className="font-display text-lg font-semibold text-[#F5474E]">Delete {confirm.name}?</h3>
            <p className="mt-2 text-sm text-[#8FB5AE]">Interview practice for this role will be removed.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setConfirm(null)} className="rounded-lg border border-[#1C3A40] px-4 py-2 text-sm font-semibold text-[#E6FDF6]">Cancel</button>
              <button onClick={() => del(confirm)} className="rounded-lg bg-[#F5474E] px-4 py-2 text-sm font-semibold text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

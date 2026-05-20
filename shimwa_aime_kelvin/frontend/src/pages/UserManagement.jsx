import { useEffect, useState } from "react";
import { api } from "../api/client";
import DashboardLayout from "../layouts/DashboardLayout";

const emptyForm = { Username: "", Password: "" };

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadUsers = async () => {
    try {
      const res = await api.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const saveUser = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/users/${editingId}`, form);
        setMessage("User updated successfully.");
      } else {
        await api.post("/auth/register", form);
        setMessage("User created successfully.");
      }

      resetForm();
      loadUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not save user");
    }
  };

  const startEdit = (user) => {
    setEditingId(user.UserID);
    setForm({ Username: user.Username, Password: "" });
    setMessage("Leave password empty if you do not want to change it.");
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      setMessage("User deleted successfully.");
      loadUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not delete user");
    }
  };

  return (
    <DashboardLayout title="Users">
      <section className="grid gap-5 xl:grid-cols-[0.9fr_1.4fr]">
        <form onSubmit={saveUser} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Controlled access</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">User management</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Create, edit, and remove users from one place.</p>

          <div className="mt-5 grid gap-3">
            <input placeholder="Username" value={form.Username} onChange={(e) => setForm({ ...form, Username: e.target.value })} className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400" />
            <input placeholder={editingId ? "New password optional" : "Password"} type="password" value={form.Password} onChange={(e) => setForm({ ...form, Password: e.target.value })} className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400" />
            <div className="flex flex-col gap-2 sm:flex-row">
              <button className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                {editingId ? "Update User" : "Create User"}
              </button>
              {editingId && (
                <button type="button" onClick={resetForm} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                  Cancel
                </button>
              )}
            </div>
          </div>

          {message && <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">{message}</p>}
        </form>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Accounts</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">System users</h2>
            </div>
            <p className="text-sm text-slate-500">{users.length} total</p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {users.map((u) => (
                  <tr key={u.UserID}>
                    <td className="px-4 py-3 font-semibold text-slate-600">{u.UserID}</td>
                    <td className="px-4 py-3 font-semibold text-slate-950">{u.Username}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => startEdit(u)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">Edit</button>
                        <button onClick={() => deleteUser(u.UserID)} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="px-4 py-8 text-center text-sm text-slate-500">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
}

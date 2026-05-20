import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { saveUser } from "../utils/auth";

export default function Login() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ Username: "", Password: "" });

  useEffect(() => {
    if (localStorage.getItem("user")) navigate("/");
  }, [navigate]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      await api.post("/auth/register", form);
      setMessage("Account created. You can now sign in.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Could not create account");
    }
  };

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);
      saveUser(res.data);
      navigate("/");
    } catch (err) {
      setMessage(err.response?.data?.message || "Sign in failed");
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-8">
      <section className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Create Batman</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">Sign in</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Access your admin workspace.</p>
        </div>

        <div className="grid gap-4">
          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Username
            <input name="Username" value={form.Username} onChange={handleChange} className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400" />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-700">
            Password
            <input name="Password" type="password" value={form.Password} onChange={handleChange} className="min-w-0 rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-slate-400" />
          </label>

          {message && <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">{message}</p>}

          <button onClick={login} className="rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">Login</button>

        </div>
      </section>
    </main>
  );
}

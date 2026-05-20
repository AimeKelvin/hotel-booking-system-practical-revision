import { NavLink, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { clearUser, getUser } from "../utils/auth";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/Rooms", label: "Rooms" },
  { to: "/Guests", label: "Guests" },
  { to: "/Bookings", label: "Bookings" },
  { to: "/Payments", label: "Payments" },
    { to: "/Reports", label: "Reports" },
  { to: "/users", label: "Users" }
];

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const user = getUser();

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}

    clearUser();
    navigate("/login");
  };

  return (
    <>
      <button
        aria-label="Close sidebar"
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-900/20 transition lg:hidden ${open ? "block" : "hidden"}`}
      />

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[min(17rem,86vw)] -translate-x-full flex-col border-r border-slate-200 bg-white px-4 py-5 transition duration-200 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:translate-x-0 ${open ? "translate-x-0 shadow-xl" : ""}`}>
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">kcs hotel</p>
            <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-950">Booking System</h1>
          </div>
          <button onClick={onClose} className="rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-600 lg:hidden">×</button>
        </div>

        <nav className="mt-5 grid gap-1 overflow-y-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-slate-100 text-slate-950"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-950"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Account</p>
          <p className="mt-1 truncate text-sm font-semibold text-slate-950">{user?.Username || "User"}</p>
          <button onClick={logout} className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950">
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

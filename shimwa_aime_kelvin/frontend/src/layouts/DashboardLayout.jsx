import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ children, title = "Dashboard" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[16rem_1fr]" style={{ "--accent": "#2563EB" }}>
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <button onClick={() => setOpen(true)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 lg:hidden">
              Menu
            </button>
            <div className="min-w-0">
              <h2 className="truncate text-base font-bold text-slate-950 sm:text-lg">KCS Hotel</h2>
              <p className="hidden text-sm text-slate-500 min-[360px]:block">Hotel Management System</p>
            </div>
          </div>
        </header>

        <main className="w-full px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

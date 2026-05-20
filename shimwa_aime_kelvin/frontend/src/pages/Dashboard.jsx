import DashboardLayout from "../layouts/DashboardLayout";

const cards = [
  { title: "Total Records", value: "128", note: "+12 this week" },
  { title: "Active Users", value: "24", note: "Controlled access" }
];

export default function Dashboard() {
  return (
    <DashboardLayout title="Dashboard">
      <section className="grid gap-4 sm:gap-6">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-400">Overview</p>
          <h1 className="mt-3 text-2xl font-black tracking-tight text-slate-950 min-[360px]:text-3xl sm:text-5xl">Dashboard</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">Simple responsive cards. Replace these values with API data for reports, totals, and status tracking.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {cards.map((card) => (
            <article key={card.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-slate-500">{card.title}</p>
              <p className="mt-3 text-4xl font-black text-slate-950">{card.value}</p>
              <p className="mt-2 text-sm font-semibold" style={{ color: "#2563EB" }}>{card.note}</p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}

export default function ProductsPage() {
  return (
    <div className="px-8 py-6 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-50 mb-1">Products</h1>
        <p className="text-sm text-slate-400">
          Explore the plans and tools available in your dashboard.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-5 text-slate-50 shadow-lg">
          <h2 className="text-lg font-semibold">Cloud Dashboard</h2>
          <p className="mt-2 text-xs text-emerald-100">
            Monitor traffic, CPU, memory, and logs in one place.
          </p>
          <p className="mt-4 text-sm font-bold">₹999 / month</p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-5 text-slate-900 shadow-lg">
          <h2 className="text-lg font-semibold">Analytics Suite</h2>
          <p className="mt-2 text-xs text-slate-900/80">
            Funnels, cohorts, and A/B experiments for your app.
          </p>
          <p className="mt-4 text-sm font-bold">₹499 / month</p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 p-5 text-slate-50 shadow-lg">
          <h2 className="text-lg font-semibold">Landing Page Kit</h2>
          <p className="mt-2 text-xs text-sky-100">
            Pre‑built sections for marketing and product launches.
          </p>
          <p className="mt-4 text-sm font-bold">Free</p>
        </div>
      </section>
    </div>
  );
}

"use client";

export default function HomePage() {
  return (
    <div className="px-8 py-6 space-y-6">
      {/* Top1: Hero banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-200 via-sky-100 to-emerald-100 p-8 text-slate-900 shadow-lg">

        <div className="max-w-2xl space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-1000/800">
            Welcome home
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">
            Build beautiful single-page experiences with Next.js & Tailwind.
          </h1>
          <p className="text-sm md:text-base text-slate-1000/90">
            This home view is the parent node. Below you will see Side 1 and Side 2
            showing featured content and quick stats.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button className="px-4 py-2 text-sm font-medium rounded-full bg-amber-300 text-slate-900 hover:bg-amber-200">
              Get Started
            </button>
            <button className="px-4 py-2 text-sm font-medium rounded-full bg-amber-300 text-slate-900 hover:bg-amber-200">
              Learn More
            </button>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-amber-300/50 blur-3xl" />
      </section>

      {/* Side1 + Side2 row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Side1: Featured products preview */}
        <div className="lg:col-span-2 rounded-2xl bg-slate-900 border border-slate-700 shadow-lg p-5">
          <h2 className="text-lg font-semibold text-slate-50 mb-3">
            Featured Products (Side 1)
          </h2>
          <p className="text-xs text-slate-400 mb-4">
            A quick look at some colorful demo products from your store.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-4 text-slate-50">
              <p className="text-xs uppercase tracking-wide">Pro Plan</p>
              <p className="mt-1 text-lg font-semibold">Cloud Dashboard</p>
              <p className="mt-2 text-xs text-emerald-100">
                Real‑time charts, alerts, and collaboration.
              </p>
              <p className="mt-3 text-sm font-bold">₹999 / month</p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 p-4 text-slate-900">
              <p className="text-xs uppercase tracking-wide">Best Seller</p>
              <p className="mt-1 text-lg font-semibold">Analytics Suite</p>
              <p className="mt-2 text-xs text-slate-900/80">
                Conversion tracking and funnel insights.
              </p>
              <p className="mt-3 text-sm font-bold">₹499 / month</p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 p-4 text-slate-50">
              <p className="text-xs uppercase tracking-wide">Starter</p>
              <p className="mt-1 text-lg font-semibold">Landing Page Kit</p>
              <p className="mt-2 text-xs text-sky-100">
                Templates for marketing and product pages.
              </p>
              <p className="mt-3 text-sm font-bold">Free</p>
            </div>
          </div>
        </div>

        {/* Side2: Quick stats */}
        <div className="rounded-2xl bg-slate-900 border border-slate-700 shadow-lg p-5">
          <h2 className="text-lg font-semibold text-slate-50 mb-3">
            Quick Stats (Side 2)
          </h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between">
              <span className="text-slate-300">Active users</span>
              <span className="font-semibold text-emerald-400">1,248</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-300">New orders today</span>
              <span className="font-semibold text-amber-300">76</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-300">Conversion rate</span>
              <span className="font-semibold text-sky-300">4.3%</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-slate-300">Support tickets</span>
              <span className="font-semibold text-pink-300">5 open</span>
            </li>
          </ul>
          <button className="mt-4 w-full rounded-full bg-sky-600 text-sm font-medium py-2 hover:bg-sky-500">
            View detailed analytics
          </button>
        </div>
      </section>
    </div>
  );
}

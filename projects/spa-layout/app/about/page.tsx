export default function AboutPage() {
  return (
    <div className="px-8 py-6 space-y-4">
      <h1 className="text-3xl font-bold text-slate-50">About</h1>
      <p className="text-sm text-slate-400 max-w-2xl">
        This demo shows how to design a single-page style dashboard using the
        Next.js App Router and Tailwind CSS. The layout uses a colorful header,
        full-width sections, and reusable patterns for cards and stats.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-4 text-slate-50">
          <h2 className="text-lg font-semibold">Next.js</h2>
          <p className="mt-2 text-xs">
            App Router, file‑based routing, and React Server Components.
          </p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 text-slate-50">
          <h2 className="text-lg font-semibold">Tailwind CSS</h2>
          <p className="mt-2 text-xs">
            Utility‑first styling with responsive and hover states.
          </p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-pink-500 p-4 text-slate-900">
          <h2 className="text-lg font-semibold">SPA Feel</h2>
          <p className="mt-2 text-xs">
            Fast navigation and shared layout for all sections.
          </p>
        </div>
      </div>
    </div>
  );
}

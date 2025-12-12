export default function SettingsPage() {
  return (
    <div className="px-8 py-6 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-slate-50 mb-1">Settings</h1>
        <p className="text-sm text-slate-400">
          Update your account, theme, and notification preferences.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-700 p-5">
          <h2 className="text-lg font-semibold text-slate-50 mb-3">
            Profile
          </h2>
          <form className="space-y-4 text-sm">
            <div>
              <label className="block text-slate-300 mb-1">Name</label>
              <input
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-1">Email</label>
              <input
                className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                placeholder="you@example.com"
              />
            </div>
            <button
              type="button"
              className="rounded-full bg-sky-600 px-4 py-2 font-medium hover:bg-sky-500"
            >
              Save changes
            </button>
          </form>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-700 p-5">
          <h2 className="text-lg font-semibold text-slate-50 mb-3">
            Preferences
          </h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center justify-between">
              <span>Dark mode</span>
              <span className="rounded-full bg-emerald-500/30 text-emerald-300 text-xs px-3 py-1">
                Enabled
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Email notifications</span>
              <span className="rounded-full bg-amber-500/30 text-amber-300 text-xs px-3 py-1">
                Important only
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span>Language</span>
              <span className="rounded-full bg-sky-500/30 text-sky-300 text-xs px-3 py-1">
                English
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

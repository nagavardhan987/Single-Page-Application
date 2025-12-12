export default function ContactPage() {
  return (
    <div className="px-8 py-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-50">Contact</h1>
      <p className="text-sm text-slate-400 max-w-xl">
        Have questions about this layout or your own project? Use the form
        below as a placeholder contact section.
      </p>

      <form className="max-w-xl rounded-2xl bg-slate-900 border border-slate-700 p-5 space-y-4 text-sm">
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
        <div>
          <label className="block text-slate-300 mb-1">Message</label>
          <textarea
            rows={4}
            className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            placeholder="Tell us what you are building..."
          />
        </div>
        <button
          type="button"
          className="rounded-full bg-emerald-600 px-4 py-2 font-medium hover:bg-emerald-500"
        >
          Send message
        </button>
      </form>
    </div>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPA Layout Demo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-slate-50 flex flex-col">
        {/* Gradient header */}
    <header className="w-full bg-slate-900/95 backdrop-blur border-b border-slate-700">
  <div className="px-8 py-3 flex items-center justify-between">
    {/* Logo / title */}
    <div className="flex items-center gap-2">
      <div className="h-7 w-7 rounded-xl bg-amber-300 text-slate-900 flex items-center justify-center text-sm font-bold shadow-sm">
        M
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-slate-50">
          My Colorful SPA
        </span>
        <span className="text-[11px] text-slate-400">
          Next.js · Tailwind · App Router
        </span>
      </div>
    </div>

    {/* Navigation */}
    <nav className="hidden md:flex items-center justify-center">
      <div className="flex items-center gap-2 rounded-full bg-slate-800 px-2 py-1 border border-slate-700 shadow-inner">
        <a
          href="/"
          className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-100 bg-slate-700 shadow-sm"
        >
          Home
        </a>
        <a
          href="/products"
          className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-emerald-300 transition"
        >
          Products
        </a>
        <a
          href="/settings"
          className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-sky-300 transition"
        >
          Settings
        </a>
        <a
          href="/about"
          className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-pink-300 transition"
        >
          About
        </a>
        <a
          href="/contact"
          className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:bg-slate-700 hover:text-amber-300 transition"
        >
          Contact
        </a>
      </div>
    </nav>

    {/* Right side pill (e.g. status) */}
    <div className="hidden md:flex items-center gap-2 text-[11px]">
      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
      <span className="text-slate-300">Live preview</span>
    </div>
  </div>
</header>

        {/* Main area uses full width */}
        <main className="flex-1 bg-slate-950/80">
          {children}
        </main>

        {/* Colorful footer */}
        <footer className="w-full bg-slate-950 border-t border-slate-800">
          <div className="px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>© 2025 My Colorful SPA. All rights reserved.</span>
            <span className="flex gap-3">
              <span className="hover:text-sky-400 cursor-pointer">Privacy</span>
              <span className="hover:text-sky-400 cursor-pointer">Terms</span>
              <span className="hover:text-sky-400 cursor-pointer">Support</span>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}

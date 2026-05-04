import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About sh4lu-z Tools — Modern Online Tools Hub",
  description: "sh4lu-z Tools is a modern, free online tools platform. Fast, private, browser-based PDF, image and video tools for creators and developers.",
  keywords: ["sh4luz tools", "free tools", "sh4luz", "online tools", "pdf tools", "image tools", "video tools"],
  openGraph: { title: "About sh4lu-z Tools", description: "Free online tools platform by sh4lu-z.", url: "https://sh4lu-z-tools.vercel.app/about", type: "website" },
  twitter: { card: "summary", title: "About sh4lu-z Tools", description: "Free online tools by sh4lu-z." },
  alternates: { canonical: "https://sh4lu-z-tools.vercel.app/about" },
};


export default function AboutPage() {
  return (
    <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-12">

      {/* Hero */}
      <div className="mb-12 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 mb-5 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/20 blur-xl scale-[2] group-hover:bg-white/30 transition-all duration-500"></div>
          <svg className="relative z-10" width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M9 9h14a7 7 0 0 1 0 14H9V9z" fill="white" fillOpacity="0.95"/>
            <path d="M9 23h9v7H9v-7z" fill="white" fillOpacity="0.7"/>
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">sh4lu-z Tools</span>
        </h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
          Modern, fast, and private online tools — built for creators, open to the world.
        </p>
      </div>

      {/* Mission */}
      <section className="mb-10 rounded-2xl border border-slate-200 dark:border-white/10 p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/30 dark:backdrop-blur-xl">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>🎯</span> Our Mission
        </h2>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
          sh4lu-z Tools exists to give everyone access to powerful productivity tools without subscriptions, 
          sign-ups, or file uploads. Every tool runs entirely in your browser — your files never leave your 
          device. We believe great software should be accessible to everyone, everywhere.
        </p>
      </section>

      {/* Why different */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span>⚡</span> Why sh4lu-z Tools is Different
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: "🔒",
              title: "100% Private",
              desc: "All processing happens in your browser. Your files are never uploaded to any server.",
            },
            {
              icon: "🚀",
              title: "Blazing Fast",
              desc: "Near-native speed for PDF and image operations — all processing happens right in your browser.",
            },
            {
              icon: "🆓",
              title: "Always Free",
              desc: "No subscriptions, no hidden fees, no sign-up required. Just open and use.",
            },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 dark:border-white/5 p-5 bg-white dark:bg-slate-900/40 dark:backdrop-blur-md">
              <span className="text-2xl block mb-2">{f.icon}</span>
              <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Creator */}
      <section className="mb-10 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 p-6 sm:p-8 bg-indigo-50/50 dark:bg-indigo-900/10">
        <div className="flex items-start gap-4">
          <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow">
            SZ
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">sh4lu-z</h2>
            <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-3">
              Building next-gen digital experiences
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-3">
              sh4lu-z Tools is proudly built and maintained by <strong>sh4lu-z</strong> — 
              dedicated to creating modern, premium digital solutions for everyone.
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              Our goal is simple: deliver technology that makes a real difference in people's daily workflows while maintaining a stunning user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mb-10">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span>📬</span> Get in Touch
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          <a
            href="https://sh4lu-z.vercel.app/contact/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-200 dark:border-white/10 px-5 py-4 bg-white dark:bg-slate-900/50 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)] transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center text-xl shrink-0">
              ✉️
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Contact Us</p>
              <p className="font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                Get in Touch
              </p>
            </div>
          </a>

          <a
            href="https://sh4lu-z-api.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-slate-200 dark:border-white/10 px-5 py-4 bg-white dark:bg-slate-900/50 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)] transition-all"
          >
            <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-500/20 flex items-center justify-center text-xl shrink-0">
              ⚡
            </div>
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">Developers</p>
              <p className="font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                API Docs
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
        >
          ← Back to Tools
        </Link>
        <p className="mt-6 text-xs text-slate-400 dark:text-slate-500">
          Designed with ❤️ by sh4lu-z
        </p>
      </div>

    </main>
  );
}

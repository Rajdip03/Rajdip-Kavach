import Link from 'next/link';
import { ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';

/**
 * Hero section for the About Us page.
 */
export default function AboutHero() {
  return (
    <section className="w-full pt-28 pb-10 sm:pt-32 sm:pb-14 bg-[#F7F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center gap-5">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0051D5] text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>About Kavach • Calm Sentinel Mission</span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl font-bold text-[#101B35] tracking-tight leading-[1.15] max-w-3xl">
          Building a Calmer, Safer Internet for Everyone.
        </h1>

        {/* Mission Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Demystifying cybersecurity for everyday families, seniors, and non-technical individuals through plainspoken threat intelligence and zero-knowledge sandboxing.
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0051D5] hover:bg-[#003EA8] text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <span>Try Instant Scanner</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/dashboard/security-guides"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 text-[#101B35] text-sm font-semibold shadow-2xs transition-colors"
          >
            <BookOpen size={15} className="text-[#0051D5]" />
            <span>Read Plainspoken Guides</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

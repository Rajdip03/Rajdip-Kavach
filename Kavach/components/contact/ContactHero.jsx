import { Mail } from 'lucide-react';

/**
 * Hero section for the Contact Us page.
 */
export default function ContactHero() {
  return (
    <section className="w-full pt-28 pb-8 sm:pt-32 sm:pb-12 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center gap-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-xs font-semibold">
          <Mail className="w-3.5 h-3.5 shrink-0" />
          <span>Safety &amp; Research Desk</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#101B35] tracking-tight leading-tight max-w-3xl">
          Get in Touch with our Safety &amp; Research Team
        </h1>

        <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Have questions about our technology, suspect a new coordinated scam wave, or want to partner on community cyber safety? We&apos;re here to help.
        </p>
      </div>
    </section>
  );
}

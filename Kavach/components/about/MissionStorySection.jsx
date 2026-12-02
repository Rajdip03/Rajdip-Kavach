import { ShieldCheck, CheckCircle2 } from 'lucide-react';

const STORY_HIGHLIGHTS = [
  'Designed for parents, grandparents, and first-time smartphone users—not SOC analysts',
  'Sandboxed memory execution ensures personal messages never touch persistent ad networks',
  'Probabilistic risk tiers backed by step-by-step next actions instead of fear cues',
];

/**
 * Editorial mission & story block explaining why Kawach exists.
 */
export default function MissionStorySection() {
  return (
    <section className="w-full py-8 bg-[#F7F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0051D5]">
              Why We Built Kawach
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B35] tracking-tight leading-snug">
              Cybersecurity shouldn&apos;t require an engineering degree or induce panic.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Modern fraud rarely looks like movie-style hacking. It arrives as a convincing bank KYC text, a fake parcel redelivery fee, or a too-good-to-be-true remote job offer sent to someone you care about.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Traditional security tools were built for corporate IT teams—filled with cryptic threat codes and intimidating red screens. We built Kawach with a different philosophy: give every household a calm, trustworthy companion that checks suspicious links and messages in seconds and explains what to do in plain language.
            </p>
          </div>

          {/* Right Calm Sentinel Box */}
          <div className="lg:col-span-5 bg-[#101B35] text-white rounded-2xl p-6 sm:p-7 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-white leading-tight">
                  The Calm Sentinel Standard
                </p>
                <p className="text-xs text-[#93C5FD]">
                  Built around psychological safety
                </p>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              {STORY_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-relaxed"
                >
                  <CheckCircle2
                    size={16}
                    className="text-[#60A5FA] shrink-0 mt-0.5"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

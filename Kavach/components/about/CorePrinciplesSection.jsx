import { MessageSquareText, Lock, Users, HeartHandshake } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: MessageSquareText,
    title: 'Plainspoken Clarity',
    description:
      'Zero jargon, plain-language risk breakdowns anyone can understand.',
    tag: 'Human-First Language',
  },
  {
    icon: Lock,
    title: 'Absolute Zero-Knowledge Privacy',
    description:
      'We sandbox scans in memory; we never harvest, store, or sell user credentials, OTPs, or private chat data.',
    tag: 'Strict Ephemeral Isolation',
  },
  {
    icon: Users,
    title: 'Proactive Community Defense',
    description:
      'Crowdsourced threat signals verified by automated forensic sandboxes to protect vulnerable communities before scams spread.',
    tag: 'Collective Early Warning',
  },
  {
    icon: HeartHandshake,
    title: 'Non-Alarmist Psychology',
    description:
      'Security guidance should empower people, never induce panic.',
    tag: 'Composed Risk Guidance',
  },
];

/**
 * 2x2 grid of Our Core Principles / Values.
 */
export default function CorePrinciplesSection() {
  return (
    <section className="w-full py-10 sm:py-12 bg-[#F7F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0051D5]">
            Our Core Principles
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B35] tracking-tight">
            Values Built Into Every Assessment
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every design decision, threat indicator, and alert tone follows four foundational commitments.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRINCIPLES.map(({ icon: Icon, title, description, tag }) => (
            <article
              key={title}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7 flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#0051D5] flex items-center justify-center shrink-0">
                <Icon size={22} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {tag}
                </span>
                <h3 className="text-lg font-semibold text-[#101B35] leading-snug">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

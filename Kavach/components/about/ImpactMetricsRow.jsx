import { ScanLine, ShieldAlert, Target, Zap } from 'lucide-react';

const IMPACT_METRICS = [
  {
    value: '2.4M+',
    label: 'Scans Analyzed',
    detail: 'Links, messages, and storefronts verified safely',
    icon: ScanLine,
    valueColor: 'text-[#0051D5]',
    iconBg: 'bg-blue-50 text-[#0051D5]',
  },
  {
    value: '185,000+',
    label: 'Threats Defused',
    detail: 'Confirmed phishing kits and spoofed domains flagged',
    icon: ShieldAlert,
    valueColor: 'text-[#101B35]',
    iconBg: 'bg-red-50 text-[#DC2626]',
  },
  {
    value: '99.4%',
    label: 'Attribution Accuracy',
    detail: 'Validated via multi-signal sandbox heuristics',
    icon: Target,
    valueColor: 'text-[#0051D5]',
    iconBg: 'bg-blue-50 text-[#0051D5]',
  },
  {
    value: '< 1.2s',
    label: 'Triage Speed',
    detail: 'Average time from paste to plainspoken guidance',
    icon: Zap,
    valueColor: 'text-[#101B35]',
    iconBg: 'bg-amber-50 text-amber-600',
  },
];

/**
 * 4-column Key Impact Metrics Row.
 */
export default function ImpactMetricsRow() {
  return (
    <section className="w-full py-6 bg-[#F7F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IMPACT_METRICS.map(
            ({ value, label, detail, icon: Icon, valueColor, iconBg }) => (
              <div
                key={label}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {label}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
                  >
                    <Icon size={18} />
                  </div>
                </div>

                <div>
                  <p
                    className={`text-3xl sm:text-4xl font-bold tracking-tight ${valueColor}`}
                  >
                    {value}
                  </p>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {detail}
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

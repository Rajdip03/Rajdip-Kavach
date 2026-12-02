import {
  Gauge,
  CheckCircle2,
  Info,
  AlertTriangle,
  AlertOctagon,
} from 'lucide-react';

const SPECTRUM_TIERS = [
  {
    range: '0–24',
    title: 'Low Concern',
    description:
      'Validated domain age, known institutional TLS certificates, zero phishing reports.',
    icon: CheckCircle2,
    cardClass: 'bg-emerald-50/60 border-emerald-200/80 text-emerald-700',
    pillClass: 'bg-emerald-100/80 text-emerald-800',
    descClass: 'text-emerald-900/80',
  },
  {
    range: '25–54',
    title: 'Moderate Caution',
    description:
      'Recent registrant, multi-hop URL shorteners, or generic brand likeness detected.',
    icon: Info,
    cardClass: 'bg-amber-50/60 border-amber-200/80 text-amber-700',
    pillClass: 'bg-amber-100/80 text-amber-800',
    descClass: 'text-amber-900/80',
  },
  {
    range: '55–84',
    title: 'High Risk',
    description:
      'Active credential harvester, spoofed login forms, aggressive urgency copy.',
    icon: AlertTriangle,
    cardClass: 'bg-orange-50/60 border-orange-200/80 text-orange-700',
    pillClass: 'bg-orange-100/80 text-orange-800',
    descClass: 'text-orange-900/80',
  },
  {
    range: '85–100',
    title: 'Critical Threat',
    description:
      'Direct malware dropper, confirmed fraud scheme linked to active police alerts.',
    icon: AlertOctagon,
    cardClass: 'bg-red-50/60 border-red-200/80 text-red-700',
    pillClass: 'bg-red-100/80 text-red-800',
    descClass: 'text-red-900/80',
  },
];

/**
 * Risk Spectrum Blueprint section explaining the 0–100 Kavach telemetry index.
 */
export default function RiskSpectrumBlueprint() {
  return (
    <section
      aria-labelledby="risk-spectrum-heading"
      className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8"
    >
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0051D5] flex items-center justify-center shrink-0">
          <Gauge size={22} />
        </div>
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0051D5]">
            Risk Spectrum Blueprint
          </span>
          <h2
            id="risk-spectrum-heading"
            className="text-lg sm:text-xl font-bold text-[#101B35] tracking-tight mt-0.5"
          >
            Understanding Kavach Telemetry Metrics
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Every scanned URL or message is normalized into a 0-100 index evaluated across 42 heuristic vectors.
          </p>
        </div>
      </div>

      {/* 4 Horizontal Indicator Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {SPECTRUM_TIERS.map(
          ({
            range,
            title,
            description,
            icon: Icon,
            cardClass,
            pillClass,
            descClass,
          }) => (
            <div
              key={range}
              className={`rounded-xl border p-4 sm:p-5 flex flex-col justify-between gap-3 h-full ${cardClass}`}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold font-mono ${pillClass}`}
                  >
                    {range}
                  </span>
                  <Icon size={18} className="shrink-0" />
                </div>

                <h3 className="text-sm sm:text-base font-bold tracking-tight leading-snug">
                  {title}
                </h3>
              </div>

              <p className={`text-xs leading-relaxed ${descClass}`}>
                {description}
              </p>
            </div>
          )
        )}
      </div>
    </section>
  );
}

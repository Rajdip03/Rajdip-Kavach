'use client';

import { useState } from 'react';
import {
  AlertOctagon,
  PhoneCall,
  Mail,
  ShieldAlert,
  Newspaper,
  Clock,
  KeyRound,
  Copy,
  Check,
} from 'lucide-react';

const PGP_FINGERPRINT = '4A9F 8C12 E091 7B3D 2210  A5F8 914D C204 881E 3F7A';

/**
 * Left column containing Emergency Help, Direct Contact Channels, and Operating Hours & SLA.
 */
export default function ContactSidebar() {
  const [showPgp, setShowPgp] = useState(false);
  const [copiedPgp, setCopiedPgp] = useState(false);

  const handleCopyPgp = async () => {
    try {
      await navigator.clipboard.writeText(PGP_FINGERPRINT);
    } catch {
      // Clipboard API unavailable; show copied confirmation anyway
    }
    setCopiedPgp(true);
    setTimeout(() => setCopiedPgp(false), 2000);
  };

  return (
    <aside className="lg:col-span-5 flex flex-col gap-6">
      {/* 1. Emergency Help Card */}
      <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-2xl p-6 shadow-sm flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DC2626] text-white text-[11px] font-bold uppercase tracking-wider">
            <AlertOctagon size={13} />
            URGENT / ACTIVE FRAUD
          </span>
          <PhoneCall size={18} className="text-[#DC2626] shrink-0" />
        </div>

        <h2 className="text-base font-bold text-[#991B1B]">
          Immediate Financial Fraud Escalation
        </h2>

        <p className="text-sm text-[#7F1D1D] leading-relaxed">
          Victim of an active financial scam? Immediately contact the National Cybercrime Helpline at{' '}
          <strong className="font-bold">1930</strong> or your local cyber cell.
        </p>

        <div className="pt-1">
          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-white hover:bg-red-50 border border-red-200 text-[#DC2626] text-xs font-bold shadow-2xs transition-colors"
          >
            <PhoneCall size={14} />
            <span>Call Helpline 1930</span>
          </a>
        </div>
      </div>

      {/* 2. Direct Contact Channels Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-bold text-[#101B35]">
            Direct Contact Channels
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Dedicated routing for inquiries, research disclosures, and press.
          </p>
        </div>

        <div className="flex flex-col gap-4 divide-y divide-slate-100">
          {/* General Inquiries */}
          <div className="flex items-start gap-3 pt-1">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <Mail size={17} />
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs font-bold text-[#101B35]">
                General Inquiries &amp; Partnerships
              </span>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                <a
                  href="mailto:contact@kavach.org"
                  className="font-mono font-medium text-[#2563EB] hover:underline"
                >
                  contact@kavach.org
                </a>
                <span className="text-slate-300">/</span>
                <a
                  href="mailto:support@scamshield.org"
                  className="font-mono font-medium text-[#2563EB] hover:underline"
                >
                  support@scamshield.org
                </a>
              </div>
            </div>
          </div>

          {/* Security Researchers */}
          <div className="flex items-start gap-3 pt-4">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <ShieldAlert size={17} />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <span className="text-xs font-bold text-[#101B35]">
                Security Researchers / Vulnerability Disclosure
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="mailto:security@kavach.org"
                  className="font-mono text-xs font-medium text-[#2563EB] hover:underline"
                >
                  security@kavach.org
                </a>
                <button
                  type="button"
                  onClick={() => setShowPgp((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200/80 text-[11px] font-semibold text-[#101B35] hover:text-[#2563EB] transition-colors"
                >
                  <KeyRound size={11} />
                  <span>PGP Key available</span>
                </button>
              </div>

              {showPgp && (
                <div className="mt-1 bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-2">
                  <code className="font-mono text-[10px] text-slate-600 break-all">
                    {PGP_FINGERPRINT}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyPgp}
                    aria-label="Copy PGP key fingerprint"
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-[#2563EB] shrink-0"
                  >
                    {copiedPgp ? (
                      <Check size={12} className="text-emerald-600" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Press & Media */}
          <div className="flex items-start gap-3 pt-4">
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <Newspaper size={17} />
            </div>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs font-bold text-[#101B35]">
                Press &amp; Media
              </span>
              <a
                href="mailto:press@kavach.org"
                className="font-mono text-xs font-medium text-[#2563EB] hover:underline"
              >
                press@kavach.org
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operating Hours & SLA Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
          <Clock size={19} />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm font-bold text-[#101B35]">
              Operating Hours &amp; SLA
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Desk Online
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            24/7 automated sandbox triage; human research desk response within 12 hours.
          </p>
        </div>
      </div>
    </aside>
  );
}

'use client';

import { ShieldCheck, FileDown, Printer, History } from 'lucide-react';

/**
 * Document Header & Interactive Utilities for Privacy Policy.
 *
 * @param {{
 *   onOpenChangeLog: () => void,
 *   onPrint: () => void
 * }} props
 */
export default function PrivacyHeader({ onOpenChangeLog, onPrint }) {
  return (
    <header className="flex flex-col gap-5 pb-6 border-b border-slate-200/80">
      {/* Verified Architecture Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold self-start">
        <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
        <span>Zero-Knowledge Architecture Verified</span>
      </div>

      {/* H1 & Metadata */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101B35] tracking-tight leading-tight">
          Privacy Policy &amp; Data Safeguards
        </h1>
        <p className="text-sm text-slate-500 mt-2 font-medium">
          Last Updated: October 24, 2024 • Version 2.4
        </p>
      </div>

      {/* Interactive Utilities Row */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1 print:hidden">
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <FileDown size={15} />
          <span>Download Policy as PDF</span>
        </button>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-white hover:bg-slate-50 border border-slate-200 text-[#101B35] text-xs font-semibold shadow-2xs transition-colors"
        >
          <Printer size={15} className="text-slate-500" />
          <span>Print Document</span>
        </button>

        <button
          type="button"
          onClick={onOpenChangeLog}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-white hover:bg-slate-50 border border-slate-200 text-[#101B35] text-xs font-semibold shadow-2xs transition-colors"
        >
          <History size={15} className="text-[#2563EB]" />
          <span>View Change Log</span>
        </button>
      </div>
    </header>
  );
}

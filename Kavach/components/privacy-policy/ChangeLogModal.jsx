'use client';

import { History, X } from 'lucide-react';
import { CHANGE_LOG } from './privacyPolicyData';

/**
 * Version History / Change Log modal for Privacy Policy.
 *
 * @param {{ isOpen: boolean, onClose: () => void }} props
 */
export default function ChangeLogModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="changelog-modal-title"
      className="fixed inset-0 z-50 bg-[#101B35]/50 backdrop-blur-xs flex items-center justify-center p-4 print:hidden"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History size={18} className="text-[#2563EB]" />
            <h2
              id="changelog-modal-title"
              className="text-base font-bold text-[#101B35]"
            >
              Privacy Policy Change Log
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close change log"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Version History List */}
        <div className="p-6 overflow-y-auto flex flex-col gap-4">
          {CHANGE_LOG.map((entry) => (
            <div
              key={entry.version}
              className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#101B35]">
                    {entry.version}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      entry.badge === 'Current'
                        ? 'bg-blue-50 text-[#2563EB] border border-blue-200'
                        : 'bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {entry.badge}
                  </span>
                </div>
                <span className="text-xs text-slate-400">{entry.date}</span>
              </div>

              <ul className="flex flex-col gap-1.5 text-xs text-slate-600 leading-relaxed">
                {entry.changes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 flex justify-end bg-slate-50/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

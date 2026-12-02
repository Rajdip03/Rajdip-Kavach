'use client';

import { useState } from 'react';
import { ChevronDown, List } from 'lucide-react';
import { POLICY_SECTIONS } from './privacyPolicyData';

/**
 * Sticky desktop Table of Contents sidebar and expandable mobile/tablet selector.
 *
 * @param {{
 *   activeId: string,
 *   onSelectSection: (id: string) => void
 * }} props
 */
export default function PrivacyToc({ activeId, onSelectSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection =
    POLICY_SECTIONS.find((s) => s.id === activeId) || POLICY_SECTIONS[0];

  const handleSelect = (id) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <aside className="lg:col-span-3 print:hidden">
      {/* Mobile / Tablet Expandable Dropdown */}
      <div className="lg:hidden bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left"
        >
          <div className="flex items-center gap-2 min-w-0">
            <List size={16} className="text-[#2563EB] shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Jump to sections
              </span>
              <span className="text-xs font-semibold text-[#101B35] truncate">
                {activeSection.tocTitle}
              </span>
            </div>
          </div>
          <ChevronDown
            size={16}
            className={`text-slate-400 shrink-0 transition-transform ${
              mobileOpen ? 'rotate-180 text-[#2563EB]' : ''
            }`}
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Policy sections"
            className="border-t border-slate-100 px-2 py-2 flex flex-col gap-1"
          >
            {POLICY_SECTIONS.map((sec) => {
              const isActive = sec.id === activeId;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelect(sec.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#2563EB] font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#101B35]'
                  }`}
                >
                  {sec.tocTitle}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block lg:sticky lg:top-24 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-3">
          Jump to sections
        </p>
        <nav aria-label="Policy sections" className="flex flex-col gap-1">
          {POLICY_SECTIONS.map((sec) => {
            const isActive = sec.id === activeId;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleSelect(sec.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all border-l-2 ${
                  isActive
                    ? 'bg-blue-50/80 border-[#2563EB] text-[#2563EB] font-semibold'
                    : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-[#101B35] font-medium'
                }`}
              >
                {sec.tocTitle}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}

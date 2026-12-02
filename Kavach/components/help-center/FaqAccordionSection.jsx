'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

/**
 * Interactive accessible FAQ Accordion stack.
 *
 * @param {{ faqs: Array<object> }} props
 */
export default function FaqAccordionSection({ faqs }) {
  const [openIds, setOpenIds] = useState(() => {
    const defaults = {};
    faqs.forEach((f) => {
      if (f.defaultExpanded) defaults[f.id] = true;
    });
    return defaults;
  });

  if (!faqs || faqs.length === 0) return null;

  const toggleItem = (id) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="max-w-3xl mx-auto w-full flex flex-col gap-6">
      <div className="flex flex-col items-center text-center gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#0051D5]">
          <HelpCircle size={14} />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#101B35] tracking-tight">
          Quick, Plainspoken Answers
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {faqs.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const panelId = `faq-panel-${item.id}`;
          const btnId = `faq-btn-${item.id}`;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? 'border-[#2563EB]/40 shadow-sm'
                  : 'border-slate-200/80 shadow-2xs hover:border-slate-300'
              }`}
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#2563EB]"
              >
                <span className="text-sm sm:text-base font-semibold text-[#101B35] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#0051D5]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-5 sm:px-6 pb-5 pt-0.5 text-sm text-slate-600 leading-relaxed border-t border-slate-100/80"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

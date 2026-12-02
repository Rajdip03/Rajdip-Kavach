'use client';

import { Search, X, LifeBuoy } from 'lucide-react';

const QUICK_SEARCH_CHIPS = [
  'link scanning',
  'delete scan history',
  'false positive',
  '1930',
];

/**
 * Hero & elevated live search section for Help Center.
 *
 * @param {{
 *   searchQuery: string,
 *   onSearchChange: (q: string) => void
 * }} props
 */
export default function HelpHeroSearch({ searchQuery, onSearchChange }) {
  return (
    <section className="w-full pt-28 pb-10 sm:pt-32 sm:pb-12 bg-[#F8FAFC] border-b border-slate-200/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col items-center text-center gap-5">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0051D5] text-xs font-semibold">
          <LifeBuoy className="w-4 h-4 shrink-0" />
          <span>Kawach Support Knowledgebase</span>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl font-bold text-[#101B35] tracking-tight leading-tight max-w-3xl">
          How can we assist you today?
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-lg text-slate-500 max-w-2xl leading-relaxed">
          Search guides, FAQs, sandbox troubleshooting, and privacy policies.
        </p>

        {/* Prominent 16px-Rounded Search Bar */}
        <div className="w-full max-w-2xl mt-2">
          <div className="relative flex items-center bg-white rounded-2xl border border-slate-200/90 shadow-md focus-within:border-[#2563EB] focus-within:ring-[3px] focus-within:ring-[#DBEAFE] transition-all">
            <Search
              size={20}
              className="absolute left-4 sm:left-5 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search help articles and FAQs"
              placeholder="e.g. How does link scanning work, delete scan history, reported false positive..."
              className="w-full bg-transparent pl-12 sm:pl-13 pr-11 py-4 text-sm sm:text-base text-[#101B35] placeholder:text-slate-400 focus:outline-none rounded-2xl"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-3.5 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Quick Topic Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs">
            <span className="text-slate-400">Popular searches:</span>
            {QUICK_SEARCH_CHIPS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => onSearchChange(term)}
                className="px-3 py-1 rounded-full bg-white border border-slate-200/80 text-slate-600 hover:border-[#2563EB]/40 hover:text-[#0051D5] transition-colors font-medium shadow-2xs"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

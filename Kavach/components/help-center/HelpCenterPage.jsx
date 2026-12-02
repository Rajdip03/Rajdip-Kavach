'use client';

import { useMemo, useState } from 'react';
import { SearchX } from 'lucide-react';
import HelpHeroSearch from './HelpHeroSearch';
import TopicCategoriesGrid from './TopicCategoriesGrid';
import RiskSpectrumBlueprint from './RiskSpectrumBlueprint';
import FaqAccordionSection from './FaqAccordionSection';
import AssistanceBanner from './AssistanceBanner';
import { HELP_TOPICS, HELP_FAQS } from './helpCenterData';

/**
 * HelpCenterPage – interactive Help Center / Support Knowledgebase inside HomeLayout.
 */
export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    if (!normalizedQuery) return HELP_TOPICS;
    return HELP_TOPICS.filter(
      (topic) =>
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.description.toLowerCase().includes(normalizedQuery) ||
        topic.keywords.some((kw) => kw.includes(normalizedQuery)) ||
        topic.articles.some(
          (a) =>
            a.title.toLowerCase().includes(normalizedQuery) ||
            a.summary.toLowerCase().includes(normalizedQuery)
        )
    );
  }, [normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return HELP_FAQS;
    return HELP_FAQS.filter(
      (faq) =>
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery) ||
        faq.keywords.some((kw) => kw.includes(normalizedQuery))
    );
  }, [normalizedQuery]);

  const noResults =
    normalizedQuery.length > 0 &&
    filteredTopics.length === 0 &&
    filteredFaqs.length === 0;

  return (
    <div className="flex flex-col bg-[#F8FAFC]">
      {/* Hero & Search */}
      <HelpHeroSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Content Container */}
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-12 py-12 flex flex-col gap-14">
        {noResults ? (
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center flex flex-col items-center gap-3 max-w-xl mx-auto w-full">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center">
              <SearchX size={24} />
            </div>
            <h2 className="text-lg font-bold text-[#101B35]">
              No results found for &ldquo;{searchQuery.trim()}&rdquo;
            </h2>
            <p className="text-sm text-slate-500 max-w-md">
              We couldn&apos;t find matching knowledgebase categories or FAQs. Try simpler keywords or reach out to our Safety Desk below.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-2 px-5 py-2.5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <>
            {/* Topic Categories Grid */}
            <TopicCategoriesGrid
              topics={filteredTopics}
              selectedTopicId={selectedTopicId}
              onSelectTopic={setSelectedTopicId}
            />

            {/* Risk Spectrum Blueprint */}
            <RiskSpectrumBlueprint />

            {/* FAQ Accordion */}
            <FaqAccordionSection faqs={filteredFaqs} />
          </>
        )}

        {/* Still Need Assistance Banner */}
        <AssistanceBanner />
      </div>
    </div>
  );
}

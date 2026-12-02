'use client';

import {
  Compass,
  FlaskConical,
  Lock,
  Flag,
  ShieldCheck,
  PhoneCall,
  ArrowRight,
  BookOpen,
  X,
} from 'lucide-react';

function TopicIcon({ iconKey }) {
  switch (iconKey) {
    case 'compass':
      return <Compass size={20} />;
    case 'flask':
      return <FlaskConical size={20} />;
    case 'lock':
      return <Lock size={20} />;
    case 'flag':
      return <Flag size={20} />;
    case 'shield':
      return <ShieldCheck size={20} />;
    case 'phone':
    default:
      return <PhoneCall size={20} />;
  }
}

/**
 * 6-Card Topic Categories Grid with expandable inline topic article reader.
 *
 * @param {{
 *   topics: Array<object>,
 *   selectedTopicId: string | null,
 *   onSelectTopic: (topicId: string | null) => void
 * }} props
 */
export default function TopicCategoriesGrid({
  topics,
  selectedTopicId,
  onSelectTopic,
}) {
  if (!topics || topics.length === 0) return null;

  const selectedTopic = topics.find((t) => t.id === selectedTopicId) || null;

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0051D5]">
            Knowledgebase Topics
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#101B35] tracking-tight mt-1">
            Browse by Category
          </h2>
        </div>
        <span className="text-xs text-slate-500">
          Select any category to view key plainspoken guides
        </span>
      </div>

      {/* 6 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => {
          const isSelected = selectedTopicId === topic.id;
          const isEmergency = topic.accent === 'red';

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() =>
                onSelectTopic(isSelected ? null : topic.id)
              }
              className={`text-left bg-white rounded-2xl p-6 border shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-5 ${
                isSelected
                  ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex flex-col gap-3.5">
                {/* Icon + Article Count Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      isEmergency
                        ? 'bg-red-50 border border-red-100 text-[#DC2626]'
                        : 'bg-blue-50 border border-blue-100 text-[#0051D5]'
                    }`}
                  >
                    <TopicIcon iconKey={topic.iconKey} />
                  </div>

                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold">
                    {topic.articleCount} articles
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-base font-semibold text-[#101B35] leading-snug">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mt-1.5">
                    {topic.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#0051D5]">
                <span>{isSelected ? 'Viewing articles' : 'Explore topic'}</span>
                <ArrowRight size={14} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Inline Selected Topic Articles Drawer */}
      {selectedTopic && (
        <div className="bg-white rounded-2xl border border-[#DBEAFE] shadow-sm p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <BookOpen size={18} className="text-[#0051D5] shrink-0" />
              <div>
                <h3 className="text-base font-bold text-[#101B35]">
                  {selectedTopic.title} — Featured Guides
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedTopic.description}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectTopic(null)}
              aria-label="Close topic articles"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedTopic.articles.map((article) => (
              <div
                key={article.title}
                className="bg-[#F8FAFC] border border-slate-200/70 rounded-xl p-4 flex flex-col gap-1.5"
              >
                <h4 className="text-sm font-semibold text-[#101B35] leading-snug">
                  {article.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {article.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

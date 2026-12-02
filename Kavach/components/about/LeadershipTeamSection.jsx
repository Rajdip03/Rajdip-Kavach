'use client';

import { useState } from 'react';
import { ShieldCheck, Award } from 'lucide-react';

const TEAM_MEMBERS = [
  {
    initials: 'RM',
    name: 'Rajdip Mondal',
    role: 'Founder & Lead Security Architect',
    group: 'leadership',
    badge: 'Core Leadership',
    bio: 'Architect of Kawach’s Calm Sentinel sandbox and multi-signal URL scoring engine, focused on making enterprise-grade phishing detection effortless for families.',
    expertise: ['Threat Telemetry', 'Zero-Knowledge Sandboxing'],
    avatarBg: 'bg-[#101B35] text-white',
  },
  {
    initials: 'AS',
    name: 'Dr. Ananya Sen',
    role: 'Head of Forensic Intelligence',
    group: 'leadership',
    badge: 'Core Leadership',
    bio: 'Former incident-response researcher specializing in adversary-in-the-middle OTP interception kits, domain longevity forensics, and smishing taxonomy.',
    expertise: ['Phishing Forensics', 'DNS Attribution'],
    avatarBg: 'bg-[#0051D5] text-white',
  },
  {
    initials: 'MD',
    name: 'Meera Deshmukh',
    role: 'Director of Plain-Language Design',
    group: 'leadership',
    badge: 'Core Leadership',
    bio: 'Leads consumer trust and non-alarmist communication research, ensuring every risk gauge and containment checklist reads clearly under stress.',
    expertise: ['Human-Centered Security', 'Accessibility'],
    avatarBg: 'bg-[#1E3A8A] text-white',
  },
  {
    initials: 'VK',
    name: 'Vikram Kulkarni',
    role: 'Banking Fraud & FinTech Advisor',
    group: 'advisory',
    badge: 'Advisory Council',
    bio: '18 years advising retail banking fraud desks across South Asia on UPI collect-request scams, credential harvesting, and rapid 1930 escalation workflows.',
    expertise: ['Payment Fraud', 'Banking Compliance'],
    avatarBg: 'bg-slate-800 text-white',
  },
  {
    initials: 'AN',
    name: 'Prof. Arvind Nair',
    role: 'Applied Privacy & Cryptography Advisor',
    group: 'advisory',
    badge: 'Advisory Council',
    bio: 'Guides Kawach’s ephemeral memory execution architecture and PII-redaction pipelines so community reporting never exposes personal user attributes.',
    expertise: ['Privacy Engineering', 'PII Redaction'],
    avatarBg: 'bg-[#0F172A] text-white',
  },
  {
    initials: 'PK',
    name: 'Priya Kapoor',
    role: 'Digital Literacy & Senior Safety Advocate',
    group: 'advisory',
    badge: 'Advisory Council',
    bio: 'Partners with senior citizen networks and regional consumer groups to test real-world scam playbooks against WhatsApp and SMS deception.',
    expertise: ['Senior Advocacy', 'Scam Education'],
    avatarBg: 'bg-[#2563EB] text-white',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Members (6)' },
  { id: 'leadership', label: 'Leadership Team' },
  { id: 'advisory', label: 'Advisory Council' },
];

/**
 * 3-column Leadership & Advisory Team section with interactive role filter.
 */
export default function LeadershipTeamSection() {
  const [filter, setFilter] = useState('all');

  const visibleMembers =
    filter === 'all'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.group === filter);

  return (
    <section className="w-full py-10 sm:py-12 bg-[#F7F9FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8">
        {/* Header + Interactive Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0051D5]">
              Leadership &amp; Advisory Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B35] tracking-tight">
              Experienced Defenders Behind Kawach
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Combining deep threat intelligence expertise with plainspoken consumer advocacy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200/80 shadow-2xs self-start md:self-auto">
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0051D5] text-white shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#101B35]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Profile Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleMembers.map((member) => {
            const isLeadership = member.group === 'leadership';
            return (
              <article
                key={member.name}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col justify-between gap-5 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col gap-4">
                  {/* Top Avatar + Classification Pill */}
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-13 h-13 rounded-2xl flex items-center justify-center text-base font-bold tracking-wide shadow-xs shrink-0 ${member.avatarBg}`}
                    >
                      {member.initials}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        isLeadership
                          ? 'bg-blue-50 text-[#0051D5] border border-blue-100'
                          : 'bg-slate-100 text-slate-600 border border-slate-200/70'
                      }`}
                    >
                      {isLeadership ? (
                        <ShieldCheck size={12} />
                      ) : (
                        <Award size={12} />
                      )}
                      {member.badge}
                    </span>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <h3 className="text-lg font-bold text-[#101B35] leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#0051D5] mt-0.5">
                      {member.role}
                    </p>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Expertise Tags */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {member.expertise.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-[#F7F9FB] border border-slate-200/70 text-[11px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

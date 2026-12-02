'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ShieldOff,
  Mail,
  Copy,
  Check,
  Cpu,
  Trash2,
  ScanSearch,
  ArrowRight,
} from 'lucide-react';
import PrivacyHeader from './PrivacyHeader';
import PrivacyToc from './PrivacyToc';
import ChangeLogModal from './ChangeLogModal';
import { POLICY_SECTIONS, NEVER_COLLECTED_ITEMS } from './privacyPolicyData';

/**
 * PrivacyPolicyPage – responsive reader layout with sticky TOC scroll-spy,
 * executive summary, 8 numbered legal & transparency sections, print/PDF support, and change log modal.
 */
export default function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState(POLICY_SECTIONS[0].id);
  const [changeLogOpen, setChangeLogOpen] = useState(false);
  const [copiedDpo, setCopiedDpo] = useState(false);

  // Scroll-spy tracking active section
  useEffect(() => {
    const handleScroll = () => {
      const offset = 150;
      let current = POLICY_SECTIONS[0].id;
      for (const sec of POLICY_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectSection = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyDpo = async () => {
    try {
      await navigator.clipboard.writeText('dpo@kavach.org');
    } catch {
      // Clipboard API unavailable; show copied confirmation anyway
    }
    setCopiedDpo(true);
    setTimeout(() => setCopiedDpo(false), 2000);
  };

  return (
    <div className="bg-[#F8FAFC] pt-28 pb-16 sm:pt-32 print:pt-4 print:pb-4 print:bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Table of Contents */}
          <PrivacyToc
            activeId={activeId}
            onSelectSection={handleSelectSection}
          />

          {/* Main Readable Document Column */}
          <article className="lg:col-span-9 max-w-4xl w-full bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-10 flex flex-col gap-8 print:border-0 print:shadow-none print:p-0">
            {/* Document Header & Utilities */}
            <PrivacyHeader
              onOpenChangeLog={() => setChangeLogOpen(true)}
              onPrint={handlePrint}
            />

            {/* Executive Summary Callout Box */}
            <div className="relative overflow-hidden bg-[#EFF6FF]/75 border border-[#DBEAFE] rounded-2xl p-5 sm:p-6">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2563EB]" />
              <div className="flex items-start gap-3.5 pl-2">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  <ShieldCheck size={19} />
                </div>
                <p className="text-sm sm:text-base text-[#101B35] leading-relaxed">
                  <strong className="font-bold">Our Promise in Plain English:</strong>{' '}
                  We never store your passwords, credit cards, or private messages. Scanned links are analyzed in disposable cloud sandboxes and immediately discarded. You can scan anonymously without an account.
                </p>
              </div>
            </div>

            {/* 8 Numbered Policy Sections */}
            <div className="flex flex-col divide-y divide-slate-100">
              {POLICY_SECTIONS.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 py-7 first:pt-2 last:pb-2 flex flex-col gap-4"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 text-[#2563EB] text-xs font-bold shrink-0">
                      {sec.number}
                    </span>
                    <h2 className="text-xl font-bold text-[#101B35] tracking-tight">
                      {sec.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {sec.summary}
                  </p>

                  {/* Section 1 Special "Never Collected" Visual Grid */}
                  {sec.hasNeverCollectGrid && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-1">
                      {NEVER_COLLECTED_ITEMS.map((item) => (
                        <div
                          key={item.title}
                          className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 text-[#DC2626] flex items-center justify-center shrink-0">
                            <ShieldOff size={16} />
                          </div>
                          <div>
                            <h3 className="text-xs sm:text-sm font-semibold text-[#101B35]">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Section 3 Ephemeral Sandbox Lifecycle Visual Strip */}
                  {sec.hasSandboxLifecycle && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-1">
                      {[
                        {
                          icon: Cpu,
                          step: '1. Isolated Container',
                          note: 'Launched in stateless cloud memory with no device access',
                        },
                        {
                          icon: ScanSearch,
                          step: '2. Heuristic Inspection',
                          note: '42 signals evaluated without storing form input',
                        },
                        {
                          icon: Trash2,
                          step: '3. Immediate Wipe',
                          note: 'RAM, cookies & DOM buffers destroyed in seconds',
                        },
                      ].map(({ icon: StepIcon, step, note }) => (
                        <div
                          key={step}
                          className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 flex flex-col gap-1.5"
                        >
                          <div className="flex items-center gap-2 text-[#2563EB] font-semibold text-xs">
                            <StepIcon size={15} />
                            <span>{step}</span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {note}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Scannable Bullet List */}
                  <ul className="flex flex-col gap-2.5 text-sm text-slate-600 leading-relaxed">
                    {sec.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Section 5 Settings Shortcut */}
                  {sec.id === 'retention-deletion' && (
                    <div className="pt-1 print:hidden">
                      <Link
                        href="/dashboard/settings"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                      >
                        <span>Manage retention &amp; data export in Settings</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}

                  {/* Section 8 DPO Direct Contact Card */}
                  {sec.hasDpoContact && (
                    <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                          <Mail size={18} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-semibold text-slate-500">
                            Data Protection Officer (Kavach Trust Desk)
                          </span>
                          <a
                            href="mailto:dpo@kavach.org"
                            className="font-mono text-sm font-bold text-[#2563EB] hover:underline"
                          >
                            dpo@kavach.org
                          </a>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyDpo}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#101B35] shadow-2xs transition-colors print:hidden self-start sm:self-center"
                      >
                        {copiedDpo ? (
                          <>
                            <Check size={14} className="text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} className="text-slate-400" />
                            <span>Copy Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* Change Log Modal */}
      <ChangeLogModal
        isOpen={changeLogOpen}
        onClose={() => setChangeLogOpen(false)}
      />
    </div>
  );
}

import Link from 'next/link';
import { ScanLine, BookOpen, Flag, ArrowRight } from 'lucide-react';

const SHORTCUTS = [
  {
    label: 'Need immediate scan triage?',
    href: '/dashboard/scan-center',
    icon: ScanLine,
  },
  {
    label: 'Looking for guide playbooks?',
    href: '/dashboard/security-guides',
    icon: BookOpen,
  },
  {
    label: 'Reporting an urgent phishing link?',
    href: '/dashboard/report-a-scam',
    icon: Flag,
  },
];

/**
 * Centered quick shortcut pills below the contact grid.
 */
export default function ContactQuickShortcuts() {
  return (
    <div className="flex flex-wrap justify-center gap-3 pt-2">
      {SHORTCUTS.map(({ label, href, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-slate-200/90 hover:border-[#2563EB]/50 hover:bg-blue-50/40 text-xs sm:text-sm font-semibold text-[#101B35] hover:text-[#2563EB] shadow-2xs transition-all group"
        >
          <Icon size={15} className="text-[#2563EB] shrink-0" />
          <span>{label}</span>
          <ArrowRight
            size={14}
            className="text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all shrink-0"
          />
        </Link>
      ))}
    </div>
  );
}

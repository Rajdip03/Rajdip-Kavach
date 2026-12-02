/**
 * Structured policy sections and version history for the Privacy Policy page.
 */

export const NEVER_COLLECTED_ITEMS = [
  {
    title: 'One-Time Passwords (OTPs) & PINs',
    detail: 'We never log, capture, or persist banking OTPs, UPI PINs, or MFA codes.',
  },
  {
    title: 'Biometric Data',
    detail: 'Zero collection of fingerprints, facial geometry, voiceprints, or device enclave keys.',
  },
  {
    title: 'Bank & Card Credentials',
    detail: 'Account numbers, netbanking passwords, CVVs, and card numbers are never stored.',
  },
  {
    title: 'Private Text Conversations',
    detail: 'Personal messages pasted for triage are scrubbed of PII and discarded post-analysis.',
  },
];

export const POLICY_SECTIONS = [
  {
    id: 'never-collect',
    number: 1,
    tocTitle: '1. Information We Never Collect',
    title: 'Information We Never Collect',
    summary:
      'Kavach is engineered on data minimization. We explicitly refuse to collect high-risk personal, biometric, or financial credentials.',
    hasNeverCollectGrid: true,
    bullets: [
      'We never access your device contacts, photo library, SMS inbox background stream, or location history.',
      'We never ask for or retain passwords entered into third-party websites opened inside our inspection tools.',
      'We do not build behavioral advertising profiles or sell telemetry to data brokers.',
    ],
  },
  {
    id: 'threat-analysis-data',
    number: 2,
    tocTitle: '2. Information We Process',
    title: 'Information We Process for Threat Analysis',
    summary:
      'When you submit a link, domain, or message snippet for inspection, Kavach processes strictly the technical artifacts required to assess fraud risk.',
    bullets: [
      'Submitted URLs & Redirect Targets: Domain names, URL path structures, and HTTP redirect hops are parsed to detect typo-squatting and known phishing kits.',
      'Sanitized Headers & Certificate Telemetry: Public TLS/SSL issuer data, DNSSEC records, and WHOIS registration age are queried cleanly.',
      'Anonymized Malware & Phishing Signatures: Structural indicators (such as malicious JavaScript hashes or urgency lures) after automatic client-side redaction of names and phone numbers.',
    ],
  },
  {
    id: 'headless-sandboxing',
    number: 3,
    tocTitle: '3. Zero-Knowledge Sandboxing',
    title: 'Zero-Knowledge Headless Sandboxing',
    summary:
      'Every suspicious URL runs inside a short-lived, memory-isolated headless browser container—never on your personal device and never inside persistent user storage.',
    hasSandboxLifecycle: true,
    bullets: [
      'Ephemeral Container Lifecycle: Each scan spins up an isolated container with zero access to other users’ sessions.',
      'Immediate Memory Destruction: Once the 0–100 probabilistic risk index is generated, the container’s RAM, cookies, DOM snapshots, and network buffers are cryptographically wiped.',
      'Anonymous Public Access: You can verify links and messages on the home scanner without registering an account or providing an email address.',
    ],
  },
  {
    id: 'community-telemetry',
    number: 4,
    tocTitle: '4. Community Telemetry',
    title: 'Community Threat Telemetry & Sanitization',
    summary:
      'When community members report scams, Kavach combines crowdsourced signals with independent automated verification while stripping personal identifiers.',
    bullets: [
      'Automated PII Scrubbing: Phone numbers, personal email addresses, bank account digits, and sender names are masked prior to entering the community threat registry.',
      'Two-Tier Attribution Transparency: Unvetted observations appear clearly labeled as "Community-Submitted Reports" until our forensic sandbox independently verifies malicious behavior.',
      'Sanitized Regional Heatmaps: Geographic scam trends are aggregated only at broad regional levels with IP geolocation stripped to preserve reporter anonymity.',
    ],
  },
  {
    id: 'retention-deletion',
    number: 5,
    tocTitle: '5. Retention & Deletion Rights',
    title: 'Data Retention & Deletion Rights',
    summary:
      'You retain complete ownership over any optional account history you choose to save.',
    bullets: [
      'Optional 90-Day History: Registered users may opt in to storing past scan summaries in their private dashboard for up to 90 days; disabling "Save Scan History" purges scans immediately after inspection.',
      'One-Click Purge: You can permanently delete all stored scan logs and bookmarked playbooks anytime from Account Settings → Danger Zone.',
      'Portable Exports: Download a complete JSON and CSV archive of your scan telemetry and reported phishing logs directly from Privacy & Data Safeguards.',
    ],
  },
  {
    id: 'cookies-tracking',
    number: 6,
    tocTitle: '6. Cookies & Tracking',
    title: 'Cookies & Tracking',
    summary:
      'Kavach enforces a strict zero-ad-tech policy across both public scanners and authenticated dashboards.',
    bullets: [
      'Zero Third-Party Advertising Cookies: We do not embed marketing pixels, cross-site tracking beacons, or behavioral retargeting scripts.',
      'Essential Security Tokens Only: Signed-in sessions use strictly necessary HTTP-only security and CSRF tokens to maintain your 2FA-protected session.',
      'No Fingerprinting: We never fingerprint browser canvases, installed fonts, or hardware graphics drivers to track returning visitors.',
    ],
  },
  {
    id: 'global-compliance',
    number: 7,
    tocTitle: '7. Legal Compliance',
    title: 'Compliance with Global Data Protection Laws',
    summary:
      'Our data stewardship practices align with major privacy frameworks so your rights are enforceable regardless of where you live.',
    bullets: [
      'Digital Personal Data Protection (DPDP) Act, 2023 (India): Explicit consent controls, purpose limitation, clear plain-language notices, and rapid grievance redressal.',
      'General Data Protection Regulation (GDPR): Full support for rights of access, rectification, erasure ("right to be forgotten"), restriction of processing, and data portability.',
      '256-Bit Encrypted Transport & Storage: All telemetry in transit uses TLS 1.3 and any optional saved user settings are encrypted at rest.',
    ],
  },
  {
    id: 'contact-dpo',
    number: 8,
    tocTitle: '8. Contact the DPO',
    title: 'Contact the Data Protection Officer',
    summary:
      'Questions about privacy safeguards, data deletion requests, or regulatory compliance are handled directly by our dedicated Data Protection Officer.',
    hasDpoContact: true,
    bullets: [
      'Response Commitment: All privacy and data deletion inquiries receive a human response within 48 hours.',
      'For active financial scams requiring immediate intervention, please also contact the National Cybercrime Helpline at 1930.',
    ],
  },
];

export const CHANGE_LOG = [
  {
    version: 'Version 2.4',
    date: 'October 24, 2024',
    badge: 'Current',
    changes: [
      'Added explicit Zero-Knowledge Headless Sandboxing lifecycle documentation and memory-wipe guarantees.',
      'Expanded Section 7 with detailed alignment for the Digital Personal Data Protection (DPDP) Act 2023.',
      'Clarified distinction between Independently Verified Threats and Community-Submitted Reports in public telemetry.',
    ],
  },
  {
    version: 'Version 2.3',
    date: 'July 12, 2024',
    badge: 'Previous',
    changes: [
      'Introduced optional 90-day scan history toggle and one-click JSON/CSV archive export.',
      'Added automated client-side PII redaction details for SMS and WhatsApp message scanning.',
    ],
  },
  {
    version: 'Version 2.2',
    date: 'February 3, 2024',
    badge: 'Archived',
    changes: [
      'Rewrote entire policy into plainspoken non-legalistic English under Calm Sentinel standards.',
      'Established dedicated Data Protection Officer contact channel at dpo@kavach.org.',
    ],
  },
];

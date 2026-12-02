/**
 * Knowledgebase topics and FAQs for the Help Center page.
 */

export const HELP_TOPICS = [
  {
    id: 'getting-started',
    iconKey: 'compass',
    title: 'Getting Started & Scanner Basics',
    description: 'How to scan URLs, SMS triage, interpreting risk scores',
    articleCount: 8,
    accent: 'blue',
    keywords: ['url', 'sms', 'link', 'scan', 'getting started', 'risk score', 'basics'],
    articles: [
      {
        title: 'How to inspect a suspicious link in 3 seconds',
        summary: 'Paste any full or shortened link (bit.ly, tinyurl) into the homepage or Scan Center scanner without opening it in your browser.',
      },
      {
        title: 'Understanding the 4-tier risk meter',
        summary: 'Learn what Safe (0–30), Caution (31–65), High Risk (66–89), and Critical (90+) scores mean and which next steps to follow.',
      },
      {
        title: 'Inspecting SMS, WhatsApp & job offer messages',
        summary: 'Copy suspicious message bodies directly into Message Scanner; personal identifiers are scrubbed client-side before analysis.',
      },
    ],
  },
  {
    id: 'sandbox',
    iconKey: 'flask',
    title: 'Threat Verification & Sandbox',
    description: 'How Kavach isolates malicious links, what happens during headless analysis',
    articleCount: 6,
    accent: 'blue',
    keywords: ['sandbox', 'headless', 'verification', 'redirect', 'ssl', 'domain', 'false positive'],
    articles: [
      {
        title: 'What happens inside Kawach’s headless VM',
        summary: 'Suspicious URLs are opened inside an ephemeral, network-isolated browser container so malware scripts or tracking pixels never touch your device.',
      },
      {
        title: 'Redirect chain unwrapping & brand mimicry checks',
        summary: 'Our analyzers follow hidden multi-hop shortlinks, inspect WHOIS domain age, and verify SSL organization records.',
      },
      {
        title: 'Reporting a false positive on a legitimate site',
        summary: 'Submit the Scan ID via the Safety Desk or Support Ticket form to trigger manual analyst verification and cache refresh.',
      },
    ],
  },
  {
    id: 'privacy',
    iconKey: 'lock',
    title: 'Privacy, Data & Anonymity',
    description: 'Zero-knowledge architecture, what data is stored, data export & deletion',
    articleCount: 7,
    accent: 'blue',
    keywords: ['privacy', 'anonymity', 'delete', 'scan history', 'export', 'password', 'zero-knowledge'],
    articles: [
      {
        title: 'Zero credential logging guarantee',
        summary: 'Sandbox memory is discarded immediately after triage. Submitted passwords, OTP fragments, and private chat snippets are never stored.',
      },
      {
        title: 'How to delete or disable Scan History',
        summary: 'Visit Settings → Privacy & Data Safeguards to toggle off 90-day scan retention or purge your local audit history anytime.',
      },
      {
        title: 'Exporting your personal data archive',
        summary: 'Download a complete JSON/CSV bundle of your saved scans and safety reports directly from Account Settings.',
      },
    ],
  },
  {
    id: 'reporting',
    iconKey: 'flag',
    title: 'Reporting Scams & Community Telemetry',
    description: 'How crowdsourced reports are vetted, tracking submission status',
    articleCount: 5,
    accent: 'blue',
    keywords: ['report', 'scam', 'community', 'telemetry', 'vetted', 'anonymous'],
    articles: [
      {
        title: 'Verified Threats vs. Community Reports',
        summary: 'Community reports provide early-warning awareness while automated sandboxes independently confirm malicious payloads before marking a threat Verified.',
      },
      {
        title: 'Submitting screenshots & receipts safely',
        summary: 'Uploaded PNG, JPG, and PDF attachments are automatically scrubbed of sensitive personal identifiers before entering our defense registry.',
      },
    ],
  },
  {
    id: 'account',
    iconKey: 'shield',
    title: 'Account & Security Settings',
    description: '2FA setup, active telemetry sessions, notification rules',
    articleCount: 6,
    accent: 'blue',
    keywords: ['2fa', 'two-factor', 'password', 'session', 'notification', 'account', 'login'],
    articles: [
      {
        title: 'Configuring authenticator app 2FA & backup codes',
        summary: 'Enable Google Authenticator, 1Password, or hardware passkeys under Settings → Account Security for maximum account resilience.',
      },
      {
        title: 'Reviewing and revoking active device sessions',
        summary: 'Inspect connected browsers and mobile apps in Active Telemetry Sessions and revoke unrecognized access in one click.',
      },
    ],
  },
  {
    id: 'emergency',
    iconKey: 'phone',
    title: 'Emergency Response & Incident Protocol',
    description: 'What to do if money was transferred, bank freezing steps, cyber helpline 1930',
    articleCount: 4,
    accent: 'red',
    keywords: ['emergency', '1930', 'money', 'bank', 'freeze', 'scammed', 'otp', 'fraud'],
    articles: [
      {
        title: 'First 30 minutes after sharing banking details or OTP',
        summary: 'Call the official number on the back of your card immediately to freeze netbanking/UPI, and preserve transaction reference IDs.',
      },
      {
        title: 'Calling National Cyber Helpline 1930',
        summary: 'Report financial cyber fraud rapidly via 1930 so clearing banks can place an emergency lien on disputed outgoing transfers.',
      },
    ],
  },
];

export const HELP_FAQS = [
  {
    id: 'store-credentials',
    question: 'Do you ever store my passwords or banking credentials entered in forms?',
    answer:
      'Never. Headless sandboxes discard all memory states immediately after analysis. Client-side redaction strips personal names, phone numbers, OTP codes, and account fragments before telemetry evaluation, and we never retain or sell sensitive credential data.',
    defaultExpanded: true,
    keywords: ['password', 'banking', 'credentials', 'store', 'privacy', 'sandbox', 'memory'],
  },
  {
    id: 'risk-scores',
    question: 'What do the Low, Moderate, High, and Critical risk scores mean?',
    answer:
      'Kawach calculates a 0–100 probabilistic risk index: Low / Safe (0–30) indicates verified domain provenance and clean threat feeds; Moderate / Caution (31–65) signals unverified claims or new domains requiring independent verification; High Risk (66–89) reflects strong phishing or impersonation indicators; Critical (90–100) confirms active credential harvesting, malware droppers, or universal blacklist matches.',
    defaultExpanded: false,
    keywords: ['low', 'moderate', 'high', 'critical', 'risk', 'score', 'gauge', 'meaning'],
  },
  {
    id: 'no-account',
    question: 'Can I use Kavach without creating an account?',
    answer:
      'Yes, anonymous public scanning is available with no sign-up required. You can paste links, messages, and storefronts directly into the homepage scanner. Creating a free account unlocks cross-device scan history, custom threat alerts, and 2FA session management.',
    defaultExpanded: false,
    keywords: ['account', 'sign up', 'anonymous', 'free', 'without', 'login'],
  },
  {
    id: 'false-positive',
    question: 'How do I report a false positive if a legitimate site was flagged?',
    answer:
      'If a trusted website was mistakenly flagged, copy the Scan ID (e.g. #KW-849204) and click "Submit a Support Ticket" or "Chat with Safety Desk" below. Our threat intelligence desk will re-run clean DNS, SSL certificate, and WHOIS verification within 24 hours and update community shields accordingly.',
    defaultExpanded: false,
    keywords: ['false positive', 'legitimate', 'flagged', 'mistake', 'review', 'report'],
  },
];

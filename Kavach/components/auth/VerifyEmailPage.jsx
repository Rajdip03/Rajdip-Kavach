import { Suspense } from 'react';
import AuthSplitShell from './AuthSplitShell';
import VerifyEmailForm from './VerifyEmailForm';

const VERIFY_BRAND_PROPS = {
  subheading:
    "We're verifying your email to keep your account safe from unauthorized access and impersonation.",
  benefits: [
    {
      iconKey: 'shieldCheck',
      title: 'Two-Step Identity Confirmation',
      description:
        'Ensures only you can authorize scans and account settings.',
    },
    {
      iconKey: 'mailCheck',
      title: 'Protected Communications',
      description:
        'Guarantees legitimate threat advisories reach your verified inbox.',
    },
    {
      iconKey: 'zap',
      title: 'Immediate Protection',
      description:
        'Start analyzing SMS, job offers, and payment links the moment you verify.',
    },
  ],
  statHighlight: 'Zero tracking',
  statText: '• No ads • Strict privacy',
};

/**
 * Responsive Email Verification page sharing the split-card authentication shell.
 */
export default function VerifyEmailPage() {
  return (
    <AuthSplitShell brandProps={VERIFY_BRAND_PROPS}>
      <Suspense
        fallback={
          <div className="max-w-md w-full mx-auto py-12 text-center text-sm text-slate-500">
            Loading verification screen...
          </div>
        }
      >
        <VerifyEmailForm />
      </Suspense>
    </AuthSplitShell>
  );
}

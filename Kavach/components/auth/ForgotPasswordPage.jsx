import AuthSplitShell from './AuthSplitShell';
import ForgotPasswordForm from './ForgotPasswordForm';

const FORGOT_BRAND_PROPS = {
  subheading:
    'Secure account recovery designed with calm, plainspoken steps and zero confusion.',
  benefits: [
    {
      iconKey: 'clock',
      title: 'End-to-End Account Integrity',
      description:
        'Password reset links expire after 15 minutes for your protection.',
    },
    {
      iconKey: 'mailCheck',
      title: 'Phishing-Safe Links',
      description:
        'All Kavach system emails come with anti-spoofing verification tokens.',
    },
    {
      iconKey: 'lock',
      title: 'No Sensitive Data in Emails',
      description:
        'We never send passwords or personal info over open email protocols.',
    },
  ],
  statHighlight: 'Plainspoken assessments',
  statText: '• Built for everyday reassurance',
};

/**
 * Responsive Forgot Password page sharing the split-card authentication shell.
 */
export default function ForgotPasswordPage() {
  return (
    <AuthSplitShell brandProps={FORGOT_BRAND_PROPS}>
      <ForgotPasswordForm />
    </AuthSplitShell>
  );
}

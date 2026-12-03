import ForgotPasswordPage from '@/components/auth/ForgotPasswordPage';

export const metadata = {
  title: 'Reset Password | Kawach Personal Defense',
  description:
    'Request a secure, phishing-safe password reset link for your Kawach account.',
};

export default function Page() {
  return <ForgotPasswordPage />;
}

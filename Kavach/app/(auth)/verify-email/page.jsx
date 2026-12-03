import VerifyEmailPage from '@/components/auth/VerifyEmailPage';

export const metadata = {
  title: 'Verify Your Email | Kawach Personal Defense',
  description:
    'Confirm your email address with a 6-digit verification code to protect your Kawach account.',
};

export default function Page() {
  return <VerifyEmailPage />;
}

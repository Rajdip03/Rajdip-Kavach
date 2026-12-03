import LoginPage from '@/components/auth/LoginPage';

export const metadata = {
  title: 'Log In',
  description:
    'Log in to your Kavach account to access saved threat scans, alerts, and community scam watch.',
};

export default function Page() {
  return <LoginPage />;
}

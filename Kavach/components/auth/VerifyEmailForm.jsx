'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Clock,
  Loader2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 48;

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function EnvelopeIllustration() {
  return (
    <div className="w-20 h-20 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center relative mx-auto">
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="w-11 h-11"
        fill="none"
      >
        <rect
          x="8"
          y="16"
          width="48"
          height="32"
          rx="6"
          fill="#FFFFFF"
          stroke="#2563EB"
          strokeWidth="2.5"
        />
        <path
          d="M10 19L30.2 33.4C31.3 34.2 32.7 34.2 33.8 33.4L54 19"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#2563EB] border-2 border-white text-white flex items-center justify-center shadow-sm">
        <ShieldCheck size={14} />
      </span>
    </div>
  );
}

/**
 * Interactive 6-digit Email Verification form with keyboard navigation,
 * paste support, countdown resend timer, and inline validation feedback.
 */
export default function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email');
  const displayEmail =
    emailParam && emailParam.trim()
      ? emailParam.trim()
      : 'sarah.jenkins@example.com';

  const inputRefs = useRef([]);

  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [resendNotice, setResendNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Live countdown timer for Resend email
  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [secondsLeft]);

  const isComplete = otp.every((digit) => /^\d$/.test(digit));

  const focusInput = (index) => {
    if (index >= 0 && index < OTP_LENGTH) {
      inputRefs.current[index]?.focus();
    }
  };

  const handleDigitChange = (index, rawValue) => {
    const digitsOnly = rawValue.replace(/\D/g, '');
    if (errorMessage) setErrorMessage('');
    if (resendNotice) setResendNotice('');

    if (!digitsOnly) {
      setOtp((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    // Handle multi-digit mobile autofill or quick paste into a single field
    if (digitsOnly.length > 1) {
      const chars = digitsOnly.slice(0, OTP_LENGTH - index).split('');
      setOtp((prev) => {
        const next = [...prev];
        chars.forEach((ch, offset) => {
          next[index + offset] = ch;
        });
        return next;
      });
      const nextFocus = Math.min(index + chars.length, OTP_LENGTH - 1);
      focusInput(nextFocus);
      return;
    }

    setOtp((prev) => {
      const next = [...prev];
      next[index] = digitsOnly;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otp[index]) {
        setOtp((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        setOtp((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
        focusInput(index - 1);
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      focusInput(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      focusInput(index + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, OTP_LENGTH);
    if (!pastedDigits) return;

    if (errorMessage) setErrorMessage('');
    const nextOtp = Array(OTP_LENGTH).fill('');
    pastedDigits.split('').forEach((digit, idx) => {
      nextOtp[idx] = digit;
    });
    setOtp(nextOtp);

    const targetIndex = Math.min(pastedDigits.length, OTP_LENGTH - 1);
    focusInput(targetIndex);
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setErrorMessage('');
    setOtp(Array(OTP_LENGTH).fill(''));
    setSecondsLeft(RESEND_SECONDS);
    setResendNotice(`A fresh 6-digit code has been sent to ${displayEmail}.`);
    focusInput(0);
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setResendNotice('');

    if (!isComplete) {
      setErrorMessage('Please enter all 6 digits from your verification email.');
      return;
    }

    const code = otp.join('');
    setIsVerifying(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 850));

      // Demo invalid/expired code guard while allowing real testing of any other 6 digits
      if (code === '000000') {
        setErrorMessage(
          'That verification code is invalid or expired. Please check your inbox or request a new code.'
        );
        return;
      }

      setIsVerified(true);
      setTimeout(() => {
        router.push('/dashboard/overview');
      }, 1100);
    } catch {
      setErrorMessage(
        'Unable to verify your code right now. Please try again in a moment.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  if (isVerified) {
    return (
      <div className="max-w-md w-full mx-auto py-8 flex flex-col items-center text-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#16A34A] flex items-center justify-center">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Email Verified Successfully
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          <strong className="text-slate-700">{displayEmail}</strong> is confirmed. Opening your Kawach defense dashboard...
        </p>
        <Link
          href="/dashboard/overview"
          className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white py-3 px-5 rounded-[10px] text-sm font-semibold transition-colors"
        >
          <span>Continue to Dashboard</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full mx-auto flex flex-col gap-5">
      {/* Envelope Illustration */}
      <EnvelopeIllustration />

      {/* Header Content */}
      <div className="text-center flex flex-col gap-1.5">
        <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
          Check your inbox
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          We sent a 6-digit verification code to{' '}
          <strong className="font-semibold text-[#101B35] break-all">
            {displayEmail}
          </strong>
        </p>
      </div>

      {/* Resend Confirmation Notice */}
      {resendNotice && (
        <div
          role="status"
          className="bg-blue-50/80 border border-blue-200 text-[#0051D5] rounded-[10px] p-3 flex items-start gap-2 text-xs font-medium"
        >
          <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
          <span>{resendNotice}</span>
        </div>
      )}

      {/* Inline Validation / Error Banner */}
      {errorMessage && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] rounded-[10px] p-3 flex items-start gap-2 text-xs font-medium"
        >
          <AlertCircle size={15} className="shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 6-Digit OTP Form */}
      <form onSubmit={handleVerify} noValidate className="flex flex-col gap-5">
        <div className="flex flex-col gap-2.5">
          <div
            className="grid grid-cols-6 gap-1.5 sm:gap-2.5 max-w-[340px] mx-auto w-full"
            onPaste={handlePaste}
          >
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                aria-label={`Digit ${index + 1} of 6`}
                value={digit}
                onChange={(e) => handleDigitChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onFocus={(e) => e.target.select()}
                className={`w-full h-12 sm:h-14 rounded-[10px] border text-center text-lg sm:text-xl font-bold text-[#101B35] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all ${
                  errorMessage
                    ? 'border-[#DC2626]'
                    : digit
                    ? 'border-[#2563EB] bg-blue-50/20'
                    : 'border-[#E2E8F0]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
            <Clock size={13} className="text-slate-400" />
            <span>Code expires in 10 minutes</span>
          </div>
        </div>

        {/* Primary Action Button */}
        <button
          type="submit"
          disabled={!isComplete || isVerifying}
          className="w-full py-3 px-5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isVerifying ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Verifying code...</span>
            </>
          ) : (
            <span>Verify &amp; Continue</span>
          )}
        </button>
      </form>

      {/* Resend & Change Email Section */}
      <div className="flex flex-col items-center gap-2 text-xs text-slate-500 text-center">
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <span>Didn&apos;t receive the email?</span>
          <button
            type="button"
            disabled={secondsLeft > 0}
            onClick={handleResend}
            className={`inline-flex items-center gap-1 font-semibold transition-colors ${
              secondsLeft > 0
                ? 'text-slate-400 cursor-not-allowed'
                : 'text-[#2563EB] hover:underline cursor-pointer'
            }`}
          >
            {secondsLeft === 0 && <RefreshCw size={12} />}
            <span>Resend email</span>
          </button>
          {secondsLeft > 0 && (
            <span className="font-mono text-[11px] font-semibold text-slate-600 bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-full">
              ({formatTimer(secondsLeft)})
            </span>
          )}
        </div>

        <Link
          href="/signup"
          className="font-semibold text-[#2563EB] hover:underline transition-colors"
        >
          Change email address
        </Link>
      </div>

      {/* Friendly Reassurance Banner */}
      <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 flex flex-col gap-2 text-xs text-slate-600 leading-relaxed">
        <p>
          Need to verify an urgent message before signing in? You can scan without an account on our homepage scanner.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline self-start"
        >
          <span>Try instant homepage scanner</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  KeyRound,
  Info,
  Check,
  Loader2,
  AlertCircle,
  ArrowLeft,
  MailCheck,
  RefreshCw,
} from 'lucide-react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Interactive Forgot Password / Account Recovery form.
 */
export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [resentNotice, setResentNotice] = useState(false);

  const trimmedEmail = email.trim();
  const isEmailValid = EMAIL_REGEX.test(trimmedEmail);
  const emailError =
    touched && !isEmailValid
      ? 'Please enter a valid registered email address.'
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setTouched(true);

    if (!isEmailValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 850));
      setIsSent(true);
    } catch {
      setSubmitError(
        'We could not process your recovery request right now. Please try again shortly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    setResentNotice(true);
    setTimeout(() => setResentNotice(false), 3000);
  };

  if (isSent) {
    return (
      <div className="max-w-md w-full mx-auto flex flex-col gap-5 py-4">
        <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center">
          <MailCheck size={24} />
        </div>

        <div className="flex flex-col gap-1.5">
          <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
            Check your email
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            If an account exists for{' '}
            <strong className="font-semibold text-[#101B35] break-all">
              {trimmedEmail}
            </strong>
            , we&apos;ve sent a secure password reset link.
          </p>
        </div>

        <div className="bg-[#EFF6FF]/75 border border-[#DBEAFE] rounded-[10px] p-4 flex items-start gap-2.5 text-xs text-[#101B35] leading-relaxed">
          <Info size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
          <span>
            For your security, the recovery link expires in <strong>15 minutes</strong> and includes an anti-spoofing verification token.
          </span>
        </div>

        {resentNotice && (
          <p role="status" className="text-xs font-semibold text-emerald-700">
            Another recovery link has been dispatched if the account exists.
          </p>
        )}

        <div className="flex flex-col gap-3 pt-1">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleResend}
            className="w-full py-3 px-5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Resending link...</span>
              </>
            ) : (
              <>
                <RefreshCw size={15} />
                <span>Resend reset link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsSent(false);
              setResentNotice(false);
            }}
            className="w-full py-2.5 px-4 rounded-[10px] border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-colors"
          >
            Try a different email address
          </button>
        </div>

        <div className="text-center pt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to log in</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full mx-auto flex flex-col gap-5">
      {/* Header Icon Badge */}
      <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 text-[#2563EB] flex items-center justify-center">
        <KeyRound size={22} />
      </div>

      {/* Header Content */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
          Reset your password
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed">
          Enter the email associated with your account and we&apos;ll send a secure password reset link.
        </p>
      </div>

      {/* Error Alert Banner */}
      {submitError && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] rounded-[10px] p-3.5 flex items-start gap-2.5 text-xs font-medium"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="forgot-email"
            className="text-sm font-semibold text-slate-800"
          >
            Email Address
          </label>
          <div className="relative flex items-center">
            <input
              id="forgot-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="sarah.jenkins@example.com"
              aria-invalid={Boolean(emailError)}
              aria-describedby="forgot-email-helper"
              className={`w-full min-h-[44px] h-11 bg-white border rounded-[10px] py-2.5 px-3.5 pr-10 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all ${
                emailError ? 'border-[#DC2626]' : 'border-[#E2E8F0]'
              }`}
            />
            {isEmailValid && (
              <span
                aria-label="Valid email address"
                className="absolute right-3 w-5 h-5 rounded-full bg-[#2563EB] text-white flex items-center justify-center pointer-events-none"
              >
                <Check size={12} strokeWidth={3} />
              </span>
            )}
          </div>

          <span id="forgot-email-helper" className="text-xs text-slate-500">
            Enter your registered email address
          </span>

          {emailError && (
            <p className="text-xs font-medium text-[#DC2626]">{emailError}</p>
          )}
        </div>

        {/* Subtle Info Alert Box */}
        <div className="bg-[#EFF6FF]/75 border border-[#DBEAFE] rounded-[10px] p-3.5 flex items-start gap-2.5 text-xs text-[#101B35]">
          <Info size={16} className="text-[#2563EB] shrink-0 mt-0.5" />
          <span className="leading-relaxed">
            We&apos;ll send a secure one-time link if the account exists.
          </span>
        </div>

        {/* Primary Action Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm rounded-[10px] py-3 px-5 inline-flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending reset link...</span>
            </>
          ) : (
            <span>Send reset link</span>
          )}
        </button>
      </form>

      {/* Secondary Navigation */}
      <div className="text-center pt-1">
        <Link
          href="/login"
          className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Back to log in</span>
        </Link>
      </div>
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import {
  ChevronDown,
  UploadCloud,
  FileText,
  FileImage,
  Trash2,
  Lock,
  Send,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';

const SUBJECT_CATEGORIES = [
  'Suspected Coordinated Attack',
  'Community Partnership',
  'Media / Interview',
  'Technical Support',
  'Feedback & Suggestion',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_CHARS = 2000;
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Right-column Contact Form card with client-side validation,
 * character counter, 10MB file dropzone, loading state, and confirmation view.
 */
export default function ContactFormCard() {
  const fileInputRef = useRef(null);

  const [subject, setSubject] = useState(SUBJECT_CATEGORIES[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [fileError, setFileError] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [ticketRef, setTicketRef] = useState('');

  const isNameValid = fullName.trim().length >= 2;
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isMessageValid = message.trim().length >= 10;

  const nameError =
    touched.fullName && !isNameValid
      ? 'Please enter your full name (at least 2 characters).'
      : '';
  const emailError =
    touched.email && !isEmailValid
      ? 'Please enter a valid email address.'
      : '';
  const messageError =
    touched.message && !isMessageValid
      ? 'Please provide at least 10 characters describing your inquiry.'
      : '';

  const validateAndAttach = (file) => {
    setFileError('');
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setFileError(
        `"${file.name}" exceeds the 10MB attachment limit (${formatFileSize(file.size)}). Please attach a smaller file.`
      );
      return;
    }
    setAttachment({
      name: file.name,
      size: formatFileSize(file.size),
      isImage: file.type.startsWith('image/'),
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    validateAndAttach(dropped);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setTouched({ fullName: true, email: true, message: true });

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 850));
      const digits = Math.floor(10000 + Math.random() * 90000);
      setTicketRef(`MSG-${digits}-KW`);
    } catch {
      setSubmitError(
        'Could not send your message right now. Please try again shortly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubject(SUBJECT_CATEGORIES[0]);
    setFullName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setAttachment(null);
    setFileError('');
    setSubmitError('');
    setTicketRef('');
    setTouched({ fullName: false, email: false, message: false });
  };

  if (ticketRef) {
    return (
      <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8 sm:p-10 flex flex-col items-center text-center justify-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 size={28} />
        </div>
        <h2 className="text-2xl font-bold text-[#101B35] tracking-tight">
          Message Sent to Our Safety Desk
        </h2>
        <p className="text-sm text-slate-600 max-w-md leading-relaxed">
          Thank you, <strong className="text-[#101B35]">{fullName.trim()}</strong>. Your inquiry regarding{' '}
          <strong className="text-[#101B35]">{subject}</strong> has been queued for our human research team.
        </p>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-xs">
          <span className="text-slate-500">Reference ID: </span>
          <span className="font-mono font-bold text-[#2563EB]">
            #{ticketRef}
          </span>
        </div>

        <p className="text-xs text-slate-400">
          Expect a response at {email.trim()} within 12 hours.
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-colors"
        >
          <RotateCcw size={15} />
          <span>Send Another Message</span>
        </button>
      </div>
    );
  }

  return (
    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
      <div className="pb-5 mb-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-[#101B35] tracking-tight">
          Send a Direct Inquiry
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Share details securely with our researchers, partnerships desk, or support engineers.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-5 bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] rounded-[10px] p-3.5 flex items-start gap-2.5 text-xs font-medium"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {/* 1. Subject Category */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-subject"
            className="text-sm font-semibold text-[#101B35]"
          >
            Subject Category
          </label>
          <div className="relative flex items-center">
            <select
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full appearance-none bg-white border border-[#E2E8F0] rounded-[10px] px-4 py-2.5 pr-10 text-base sm:text-sm text-[#101B35] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all cursor-pointer"
            >
              {SUBJECT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-3.5 text-slate-400 pointer-events-none"
            />
          </div>
        </div>

        {/* 2 & 3. Full Name + Email Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-fullname"
              className="text-sm font-semibold text-[#101B35]"
            >
              Full Name <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="contact-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
              placeholder="Sarah Jenkins"
              aria-invalid={Boolean(nameError)}
              className={`w-full bg-white border rounded-[10px] px-4 py-2.5 text-base sm:text-sm text-[#101B35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all ${
                nameError ? 'border-[#DC2626]' : 'border-[#E2E8F0]'
              }`}
            />
            {nameError && (
              <p className="text-xs font-medium text-[#DC2626]">{nameError}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-semibold text-[#101B35]"
            >
              Email Address <span className="text-[#DC2626]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              placeholder="sarah.jenkins@example.com"
              aria-invalid={Boolean(emailError)}
              className={`w-full bg-white border rounded-[10px] px-4 py-2.5 text-base sm:text-sm text-[#101B35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all ${
                emailError ? 'border-[#DC2626]' : 'border-[#E2E8F0]'
              }`}
            />
            {emailError && (
              <p className="text-xs font-medium text-[#DC2626]">{emailError}</p>
            )}
          </div>
        </div>

        {/* 4. Organization / Affiliation (optional) */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-org"
            className="text-sm font-semibold text-[#101B35]"
          >
            Organization / Affiliation{' '}
            <span className="text-xs font-normal text-slate-400">(optional)</span>
          </label>
          <input
            id="contact-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="e.g., Community Cyber Safety Network"
            className="w-full bg-white border border-[#E2E8F0] rounded-[10px] px-4 py-2.5 text-base sm:text-sm text-[#101B35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all"
          />
        </div>

        {/* 5. Message or Inquiry */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="text-sm font-semibold text-[#101B35]"
            >
              Message or Inquiry <span className="text-[#DC2626]">*</span>
            </label>
            <span className="text-xs text-slate-400 tabular-nums">
              {message.length.toLocaleString()} / {MAX_MESSAGE_CHARS.toLocaleString()}
            </span>
          </div>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) =>
              setMessage(e.target.value.slice(0, MAX_MESSAGE_CHARS))
            }
            onBlur={() => setTouched((t) => ({ ...t, message: true }))}
            placeholder="Tell us about the suspected scam wave, partnership proposal, or support question..."
            aria-invalid={Boolean(messageError)}
            className={`w-full bg-white border rounded-[10px] px-4 py-3 text-base sm:text-sm text-[#101B35] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/25 focus:border-[#2563EB] transition-all resize-y leading-relaxed ${
              messageError ? 'border-[#DC2626]' : 'border-[#E2E8F0]'
            }`}
          />
          {messageError && (
            <p className="text-xs font-medium text-[#DC2626]">
              {messageError}
            </p>
          )}
        </div>

        {/* 6. Attachment Dropzone (max 10MB) */}
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#101B35]">
            Attachment{' '}
            <span className="text-xs font-normal text-slate-400">
              (optional screenshots or logs, max 10MB)
            </span>
          </span>

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`rounded-xl border-2 border-dashed p-5 flex flex-col items-center text-center gap-2 transition-all ${
              isDragging
                ? 'border-[#2563EB] bg-blue-50/60'
                : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
            }`}
          >
            <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#2563EB] flex items-center justify-center shadow-2xs">
              <UploadCloud size={18} />
            </div>
            <p className="text-xs font-medium text-[#101B35]">
              Drag and drop a screenshot or log file here
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.pdf,.txt,.log,.json,.csv"
              onChange={(e) => {
                validateAndAttach(e.target.files?.[0]);
                e.target.value = '';
              }}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-[#101B35] shadow-2xs transition-colors"
            >
              Browse Files
            </button>
          </div>

          {fileError && (
            <p
              role="alert"
              className="text-xs font-medium text-[#DC2626] flex items-center gap-1.5"
            >
              <AlertCircle size={14} className="shrink-0" />
              <span>{fileError}</span>
            </p>
          )}

          {attachment && (
            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[10px] bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
                  {attachment.isImage ? (
                    <FileImage size={16} />
                  ) : (
                    <FileText size={16} />
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-semibold text-[#101B35] truncate">
                    {attachment.name}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {attachment.size}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAttachment(null)}
                aria-label="Remove attached file"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-[#DC2626] hover:bg-red-50 transition-colors shrink-0"
              >
                <Trash2 size={13} />
                <span>Remove</span>
              </button>
            </div>
          )}
        </div>

        {/* Privacy Pledge Note */}
        <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-[10px] px-4 py-3 flex items-center gap-2.5 text-xs text-slate-600">
          <Lock size={14} className="text-[#2563EB] shrink-0" />
          <span>
            Your message and submitted telemetry are handled with end-to-end encryption.
          </span>
        </div>

        {/* Primary Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 px-6 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:ring-offset-2 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={15} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

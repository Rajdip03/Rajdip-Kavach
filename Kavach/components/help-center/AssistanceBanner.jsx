'use client';

import { useState } from 'react';
import {
  MessageSquare,
  Ticket,
  X,
  Send,
  ShieldCheck,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';

/**
 * Still Need Assistance Banner with interactive Safety Desk Chat and Support Ticket modals.
 */
export default function AssistanceBanner() {
  const [activeModal, setActiveModal] = useState(null); // 'chat' | 'ticket' | null
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketTopic, setTicketTopic] = useState('False Positive Review');
  const [ticketDetails, setTicketDetails] = useState('');
  const [ticketSent, setTicketSent] = useState(false);

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'desk',
      text: 'Hello! You are connected with the Kawach Safety Desk. Share a Scan ID or describe a suspicious message and we will guide you calmly.',
    },
  ]);

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      {
        sender: 'desk',
        text: 'Thank you. Remember: never share passwords or OTPs. Our specialist queue has received your note and will respond shortly. For urgent bank fraud, dial 1930 immediately.',
      },
    ]);
    setChatInput('');
  };

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketEmail.trim() || !ticketDetails.trim()) return;
    setTicketSent(true);
  };

  return (
    <>
      <section className="w-full">
        <div className="bg-[#101B35] text-white rounded-2xl p-8 sm:p-10 text-center shadow-lg flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs font-semibold">
            <ShieldCheck size={14} />
            <span>Calm Human Support</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Can&apos;t find what you&apos;re looking for?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
            Our safety desk can help review flagged false positives, walk through account recovery steps, or answer privacy questions in plain English.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveModal('chat')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <MessageSquare size={16} />
              <span>Chat with Safety Desk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTicketSent(false);
                setActiveModal('ticket');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-white/10 hover:bg-white/15 border border-white/25 text-white text-sm font-semibold transition-colors"
            >
              <Ticket size={16} />
              <span>Submit a Support Ticket</span>
            </button>
          </div>

          <div className="pt-3 inline-flex items-center gap-2 text-xs text-blue-200/90">
            <PhoneCall size={13} className="shrink-0" />
            <span>
              Financial fraud emergency? Call National Cyber Helpline <strong>1930</strong> immediately.
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Modal Overlay */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#101B35]/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activeModal === 'chat' ? (
                  <MessageSquare size={18} className="text-[#0051D5]" />
                ) : (
                  <Ticket size={18} className="text-[#0051D5]" />
                )}
                <h3 className="text-base font-bold text-[#101B35]">
                  {activeModal === 'chat'
                    ? 'Kawach Safety Desk Chat'
                    : 'Submit a Support Ticket'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {activeModal === 'chat' ? (
              <div className="p-6 flex flex-col gap-4">
                <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 max-h-64 overflow-y-auto flex flex-col gap-3">
                  {chatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl text-xs leading-relaxed max-w-[85%] ${
                        msg.sender === 'user'
                          ? 'bg-[#2563EB] text-white self-end'
                          : 'bg-white border border-slate-200 text-slate-700 self-start'
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendChat} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask a question or paste a Scan ID..."
                    className="flex-1 bg-white border border-slate-200 rounded-[10px] px-3.5 py-2.5 text-sm text-[#101B35] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    <Send size={14} />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            ) : ticketSent ? (
              <div className="p-8 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-lg font-bold text-[#101B35]">
                  Support Ticket Received
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
                  We have logged your request regarding <strong className="text-[#101B35]">{ticketTopic}</strong> and will reply to <strong className="text-[#101B35]">{ticketEmail}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="mt-2 px-5 py-2.5 rounded-[10px] bg-[#2563EB] text-white text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ticket-topic" className="text-xs font-semibold text-[#101B35]">
                    Topic
                  </label>
                  <select
                    id="ticket-topic"
                    value={ticketTopic}
                    onChange={(e) => setTicketTopic(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-[10px] px-3.5 py-2.5 text-sm text-[#101B35] focus:outline-none focus:border-[#2563EB]"
                  >
                    <option>False Positive Review</option>
                    <option>Privacy &amp; Data Deletion</option>
                    <option>Account &amp; 2FA Troubleshooting</option>
                    <option>Incident Follow-up</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ticket-email" className="text-xs font-semibold text-[#101B35]">
                    Your Email Address
                  </label>
                  <input
                    id="ticket-email"
                    type="email"
                    required
                    value={ticketEmail}
                    onChange={(e) => setTicketEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-slate-200 rounded-[10px] px-3.5 py-2.5 text-sm text-[#101B35] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ticket-details" className="text-xs font-semibold text-[#101B35]">
                    Details or Scan ID
                  </label>
                  <textarea
                    id="ticket-details"
                    rows={3}
                    required
                    value={ticketDetails}
                    onChange={(e) => setTicketDetails(e.target.value)}
                    placeholder="Include any Scan ID (e.g., #KW-849204) or question details..."
                    className="w-full bg-white border border-slate-200 rounded-[10px] px-3.5 py-2.5 text-sm text-[#101B35] focus:outline-none focus:border-[#2563EB] resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2.5 rounded-[10px] border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-[10px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold"
                  >
                    Submit Ticket
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

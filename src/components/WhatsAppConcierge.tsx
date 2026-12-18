import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

interface WhatsAppConciergeProps {
  onOpenTracking: () => void;
}

interface ConciergeReply {
  prompt: string;
  answer: string;
}

const QUICK_REPLIES: ConciergeReply[] = [
  {
    prompt: 'Is the 18K plating waterproof?',
    answer:
      'Yes! Our 316L stainless steel pieces feature PVD 18K gold plating that resists sweat, water, and Indian humidity. Every piece includes a 6-month anti-tarnish cover.',
  },
  {
    prompt: 'How fast is delivery in India?',
    answer:
      'Orders ship within 24 hours from Mumbai. Metro cities (Mumbai, Delhi, Bengaluru, Hyderabad) receive orders in 1–2 days; other pincodes take 3–4 business days.',
  },
  {
    prompt: 'Can I pay via Cash on Delivery?',
    answer:
      'Yes, Cash or UPI on Delivery is available across 25,000+ pincodes with a nominal ₹49 COD verification fee. Prepaid UPI & Card orders ship free above ₹999.',
  },
];

export function WhatsAppConcierge({ onOpenTracking }: WhatsAppConciergeProps) {
  const [open, setOpen] = useState(false);
  const [selectedReply, setSelectedReply] = useState<ConciergeReply | null>(QUICK_REPLIES[0]);
  const [customMsg, setCustomMsg] = useState('');
  const [sentNote, setSentNote] = useState<string | null>(null);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] sm:w-[340px] rounded-md bg-surface-card border border-outline shadow-2xl overflow-hidden">
          <div className="px-4 py-3 bg-success text-on-success flex items-center justify-between">
            <div>
              <p className="font-title text-[14px] font-semibold">Jewel Demo Concierge</p>
              <p className="font-body text-[11px] opacity-90">Styling &amp; WhatsApp order help</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close concierge"
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 flex flex-col gap-3 bg-surface">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((item) => (
                <button
                  key={item.prompt}
                  type="button"
                  onClick={() => {
                    setSelectedReply(item);
                    setSentNote(null);
                  }}
                  className={`px-2.5 py-1.5 rounded border text-left text-[11px] font-medium transition-colors ${
                    selectedReply?.prompt === item.prompt
                      ? 'border-primary bg-surface-container text-on-surface'
                      : 'border-outline bg-surface-card text-on-surface-muted hover:border-accent'
                  }`}
                >
                  {item.prompt}
                </button>
              ))}
            </div>

            {selectedReply && (
              <div className="p-3 rounded bg-surface-card border border-outline-variant text-[12px] leading-[18px] text-on-surface">
                {selectedReply.answer}
              </div>
            )}

            {sentNote && (
              <div className="p-3 rounded bg-success/10 border border-success/30 text-[12px] text-success">
                {sentNote}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!customMsg.trim()) return;
                setSentNote(
                  `Message queued for concierge@jeweldemo.in: "${customMsg.trim()}". Our Mumbai styling desk replies within 15 minutes.`
                );
                setCustomMsg('');
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Ask a styling question..."
                aria-label="Ask Jewel Demo concierge"
                className="flex-1 px-3 py-2 rounded bg-surface-card border border-outline text-[12px] text-on-surface focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenTracking();
              }}
              className="text-left font-label text-[11px] font-semibold uppercase tracking-wider text-accent-bronze hover:text-on-surface transition-colors"
            >
              Track an existing order →
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp Support and Order Updates"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-success text-on-success shadow-lg hover:opacity-95 transition-opacity"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="font-label text-[12px] font-medium hidden sm:inline">
          WhatsApp Concierge
        </span>
      </button>
    </div>
  );
}

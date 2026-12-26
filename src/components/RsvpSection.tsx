import { useState } from 'react';
import { MessageCircle, Send, Minus, Plus, Share2 } from 'lucide-react';
import type { InvitationData, RsvpState } from '../types/invitation';
import { buildWhatsAppRsvpUrl, type BlessingItem } from '../utils/invitationHash';
import { HairlineDivider } from './RoyalOrnament';

interface RsvpSectionProps {
  data: InvitationData;
  onShare: () => void;
  onAddBlessing: (blessing: BlessingItem) => void;
}

export function RsvpSection({ data, onShare, onAddBlessing }: RsvpSectionProps) {
  const [rsvp, setRsvp] = useState<RsvpState>({
    status: 'yes',
    guests: 2,
    guestName: '',
    note: '',
  });

  const waUrl = buildWhatsAppRsvpUrl(data, rsvp);

  const handlePostWish = () => {
    const cleanNote = rsvp.note.trim();
    if (!cleanNote) return;
    onAddBlessing({
      text: cleanNote,
      author: rsvp.guestName.trim() || 'સ્નેહી મહેમાન',
    });
    setRsvp((s) => ({ ...s, note: '' }));
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="px-6 sm:px-9 py-12 text-center"
    >
      <p
        className="text-xs font-medium tracking-[0.16em]"
        style={{ color: 'var(--theme-gold-deep)' }}
      >
        RSVP · સ્નેહ સંદેશ
      </p>
      <h2
        id="rsvp-heading"
        className="font-display mt-1.5 text-[28px] sm:text-[32px] font-semibold"
        style={{ color: 'var(--theme-primary-deep)' }}
      >
        આપ પધારી રહ્યા છો ને?
      </h2>
      <HairlineDivider className="mt-3 mb-7" />

      <div
        className="rounded-2xl border p-5 sm:p-6 text-left shadow-[0_12px_32px_rgba(46,21,32,0.06)]"
        style={{
          backgroundColor: 'var(--theme-ivory)',
          borderColor: 'var(--theme-hairline)',
        }}
      >
        {/* Response toggle */}
        <div
          role="group"
          aria-label="હાજરીનો જવાબ"
          className="grid grid-cols-2 gap-2.5"
        >
          <button
            type="button"
            onClick={() => setRsvp((s) => ({ ...s, status: 'yes' }))}
            aria-pressed={rsvp.status === 'yes'}
            className="min-h-[48px] cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors"
            style={{
              backgroundColor:
                rsvp.status === 'yes' ? 'var(--theme-primary)' : 'var(--theme-ivory-deep)',
              borderColor:
                rsvp.status === 'yes' ? 'var(--theme-primary)' : 'var(--theme-hairline)',
              color: rsvp.status === 'yes' ? '#fcf8f1' : 'var(--theme-ink)',
            }}
          >
            હા, ચોક્કસ!
          </button>
          <button
            type="button"
            onClick={() => setRsvp((s) => ({ ...s, status: 'blessings' }))}
            aria-pressed={rsvp.status === 'blessings'}
            className="min-h-[48px] cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors"
            style={{
              backgroundColor:
                rsvp.status === 'blessings'
                  ? 'var(--theme-primary)'
                  : 'var(--theme-ivory-deep)',
              borderColor:
                rsvp.status === 'blessings'
                  ? 'var(--theme-primary)'
                  : 'var(--theme-hairline)',
              color: rsvp.status === 'blessings' ? '#fcf8f1' : 'var(--theme-ink)',
            }}
          >
            આશીર્વાદ મોકલીશું
          </button>
        </div>

        {/* Guest count stepper */}
        {rsvp.status === 'yes' && (
          <div
            className="mt-4 flex items-center justify-between rounded-xl border px-4 py-2.5"
            style={{
              backgroundColor: 'var(--theme-ivory-deep)',
              borderColor: 'var(--theme-hairline)',
            }}
          >
            <span className="text-sm font-medium" style={{ color: 'var(--theme-ink)' }}>
              મહેમાનોની સંખ્યા
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="મહેમાન સંખ્યા ઘટાડો"
                onClick={() =>
                  setRsvp((s) => ({ ...s, guests: Math.max(1, s.guests - 1) }))
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-black/5"
                style={{
                  borderColor: 'var(--theme-gold)',
                  color: 'var(--theme-primary-deep)',
                }}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <output
                aria-live="polite"
                className="font-serif-latin tabular-nums min-w-[3.6rem] text-center text-base font-semibold"
                style={{ color: 'var(--theme-ink)' }}
              >
                {rsvp.guests} વ્યક્તિ
              </output>
              <button
                type="button"
                aria-label="મહેમાન સંખ્યા વધારો"
                onClick={() =>
                  setRsvp((s) => ({ ...s, guests: Math.min(25, s.guests + 1) }))
                }
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-black/5"
                style={{
                  borderColor: 'var(--theme-gold)',
                  color: 'var(--theme-primary-deep)',
                }}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Guest Name */}
        <div className="mt-4">
          <label
            htmlFor="rsvp-guest-name"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--theme-ink)' }}
          >
            આપનું નામ / પરિવાર
          </label>
          <input
            id="rsvp-guest-name"
            type="text"
            value={rsvp.guestName}
            onChange={(e) => setRsvp((s) => ({ ...s, guestName: e.target.value }))}
            placeholder="જેમ કે: મહેતા પરિવાર"
            className="w-full min-h-[44px] rounded-xl border px-3.5 py-2.5 text-sm bg-white/85"
            style={{ borderColor: 'var(--theme-hairline)', color: 'var(--theme-ink)' }}
          />
        </div>

        {/* Wishes / Note */}
        <div className="mt-4">
          <label
            htmlFor="rsvp-note"
            className="block text-sm font-medium mb-1.5"
            style={{ color: 'var(--theme-ink)' }}
          >
            નવદંપતી માટે શુભેચ્છા (વૈકલ્પિક)
          </label>
          <textarea
            id="rsvp-note"
            rows={2}
            value={rsvp.note}
            onChange={(e) => setRsvp((s) => ({ ...s, note: e.target.value }))}
            placeholder="જેમ કે: બંને હંમેશા ખુશ રહો અને પ્રગતિ કરો"
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white/85 resize-none"
            style={{ borderColor: 'var(--theme-hairline)', color: 'var(--theme-ink)' }}
          />
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (rsvp.note.trim()) {
                handlePostWish();
              }
            }}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-transform hover:brightness-105 active:scale-[0.98]"
            style={{
              backgroundColor: '#1f7a4c',
              boxShadow: '0 8px 20px rgba(31, 122, 76, 0.24)',
            }}
          >
            <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            <span>WhatsApp પર જવાબ મોકલો</span>
          </a>

          {rsvp.note.trim() && (
            <button
              type="button"
              onClick={handlePostWish}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-[#fcf8f1] transition-transform hover:brightness-110 active:scale-[0.98]"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>શુભેચ્છા દીવાલ પર ઉમેરો</span>
            </button>
          )}

          <button
            type="button"
            onClick={onShare}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-black/5"
            style={{
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-primary-deep)',
              backgroundColor: 'var(--theme-ivory-deep)',
            }}
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>કંકોત્રીની લિંક શેર કરો</span>
          </button>
        </div>
      </div>
    </section>
  );
}

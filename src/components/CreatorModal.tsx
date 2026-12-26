import { useMemo, useState } from 'react';
import { Check, Copy, Plus, Trash2, X } from 'lucide-react';
import { SWATCH_PRESETS, THEME_LIST } from '../config/themes';
import type { InvitationData, WeddingEvent } from '../types/invitation';
import { buildShareUrl } from '../utils/invitationHash';

interface CreatorModalProps {
  open: boolean;
  data: InvitationData;
  onChange: (next: InvitationData) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function CreatorModal({
  open,
  data,
  onChange,
  onClose,
  onNotify,
}: CreatorModalProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return buildShareUrl(data, window.location.origin, window.location.pathname);
  }, [data]);

  if (!open) return null;

  const updateField = <K extends keyof InvitationData>(
    key: K,
    value: InvitationData[K]
  ) => {
    onChange({ ...data, [key]: value });
  };

  const updateEvent = (index: number, patch: Partial<WeddingEvent>) => {
    const nextEvents = data.ev.map((ev, i) =>
      i === index ? { ...ev, ...patch } : ev
    );
    updateField('ev', nextEvents);
  };

  const addEvent = () => {
    updateField('ev', [
      ...data.ev,
      {
        n: 'નવો પ્રસંગ',
        d: data.date,
        t: '18:00',
        dc: 'પરંપરાગત વસ્ત્રો',
        c: ['#a61c5c'],
      },
    ]);
  };

  const removeEvent = (index: number) => {
    updateField(
      'ev',
      data.ev.filter((_, i) => i !== index)
    );
  };

  const addSwatch = (eventIndex: number, hex: string) => {
    const current = data.ev[eventIndex]?.c || [];
    if (current.includes(hex) || current.length >= 6) return;
    updateEvent(eventIndex, { c: [...current, hex] });
  };

  const removeSwatch = (eventIndex: number, swatchIndex: number) => {
    const current = data.ev[eventIndex]?.c || [];
    updateEvent(eventIndex, {
      c: current.filter((_, i) => i !== swatchIndex),
    });
  };

  const copyLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const temp = document.createElement('textarea');
        temp.value = shareUrl;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      onNotify('નવી #c= શેર લિંક કૉપી થઈ ગઈ!');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('લિંક તૈયાર છે — બોક્સમાંથી કૉપી કરો.');
    }
  };

  const inputClass =
    'w-full rounded-xl border bg-white/90 px-3 py-2 text-sm focus:border-[var(--theme-gold)] outline-none';
  const inputStyle = {
    borderColor: 'var(--theme-hairline)',
    color: 'var(--theme-ink)',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-modal-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-black/60 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-[540px] flex-col overflow-hidden rounded-2xl border shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
        style={{
          backgroundColor: 'var(--theme-ivory)',
          borderColor: 'var(--theme-gold)',
          color: 'var(--theme-ink)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{
            borderColor: 'var(--theme-hairline)',
            backgroundColor: 'var(--theme-ivory-deep)',
          }}
        >
          <div>
            <p
              className="text-[11px] font-medium tracking-[0.14em]"
              style={{ color: 'var(--theme-gold-deep)' }}
            >
              કંકોત્રી એડિટર
            </p>
            <h2
              id="creator-modal-title"
              className="font-display text-xl font-semibold"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              વિગતો સુધારો &amp; લિંક બનાવો
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="એડિટર બંધ કરો"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:bg-black/5"
            style={{
              borderColor: 'var(--theme-hairline)',
              color: 'var(--theme-ink-muted)',
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="editor-scroll flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Theme Picker */}
          <fieldset>
            <legend
              className="text-xs font-semibold mb-2"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              રંગ થીમ પસંદ કરો
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {THEME_LIST.map((theme) => {
                const selected = data.th === theme.key;
                return (
                  <button
                    key={theme.key}
                    type="button"
                    onClick={() => updateField('th', theme.key)}
                    aria-pressed={selected}
                    className="flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2.5 text-center transition-all"
                    style={{
                      borderColor: selected
                        ? theme.swatch
                        : 'var(--theme-hairline)',
                      backgroundColor: selected
                        ? 'var(--theme-primary-soft)'
                        : 'rgba(255,255,255,0.75)',
                      boxShadow: selected
                        ? `0 0 0 1px ${theme.swatch}`
                        : undefined,
                    }}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-white shadow-sm"
                      style={{ backgroundColor: theme.swatch }}
                    />
                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--theme-ink)' }}
                    >
                      {theme.labelGu}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Names & Family */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="ed-groom" className="block text-xs font-medium mb-1">
                વરનું નામ (Groom)
              </label>
              <input
                id="ed-groom"
                type="text"
                value={data.a}
                onChange={(e) => updateField('a', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ed-bride" className="block text-xs font-medium mb-1">
                કન્યાનું નામ (Bride)
              </label>
              <input
                id="ed-bride"
                type="text"
                value={data.b}
                onChange={(e) => updateField('b', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ed-family" className="block text-xs font-medium mb-1">
                પરિવાર / નિવેદક
              </label>
              <input
                id="ed-family"
                type="text"
                value={data.fam}
                onChange={(e) => updateField('fam', e.target.value)}
                placeholder="જેમ કે: પટેલ અને શાહ પરિવાર"
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ed-monogram" className="block text-xs font-medium mb-1">
                મોનોગ્રામ (વૈકલ્પિક)
              </label>
              <input
                id="ed-monogram"
                type="text"
                value={data.cp}
                onChange={(e) => updateField('cp', e.target.value)}
                placeholder="આ·જી"
                className={inputClass}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Date, Time & Blessing Toggle */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ed-date" className="block text-xs font-medium mb-1">
                લગ્નની તારીખ
              </label>
              <input
                id="ed-date"
                type="date"
                value={data.date}
                onChange={(e) => updateField('date', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ed-time" className="block text-xs font-medium mb-1">
                મુહૂર્ત સમય
              </label>
              <input
                id="ed-time"
                type="time"
                value={data.time}
                onChange={(e) => updateField('time', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium"
            style={{ borderColor: 'var(--theme-hairline)', backgroundColor: 'rgba(255,255,255,0.65)' }}
          >
            <span>॥ શ્રી ગણેશાય નમઃ ॥ શ્લોક બતાવો</span>
            <input
              type="checkbox"
              checked={data.bl === 1}
              onChange={(e) => updateField('bl', e.target.checked ? 1 : 0)}
              className="h-4 w-4 accent-[#a61c5c]"
            />
          </label>

          {/* Family Note */}
          <div>
            <label htmlFor="ed-note" className="block text-xs font-medium mb-1">
              પરિવારનો સ્નેહ સંદેશ
            </label>
            <textarea
              id="ed-note"
              rows={2}
              value={data.fm}
              onChange={(e) => updateField('fm', e.target.value)}
              className={inputClass}
              style={inputStyle}
            />
          </div>

          {/* Venue & WhatsApp */}
          <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--theme-hairline)' }}>
            <h3
              className="text-xs font-semibold"
              style={{ color: 'var(--theme-primary-deep)' }}
            >
              સ્થળ &amp; WhatsApp RSVP
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="ed-venue" className="block text-xs font-medium mb-1">
                  સ્થળનું નામ
                </label>
                <input
                  id="ed-venue"
                  type="text"
                  value={data.vn}
                  onChange={(e) => updateField('vn', e.target.value)}
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="ed-wa" className="block text-xs font-medium mb-1">
                  WhatsApp RSVP નંબર
                </label>
                <input
                  id="ed-wa"
                  type="tel"
                  value={data.wa}
                  onChange={(e) => updateField('wa', e.target.value)}
                  placeholder="9198XXXXXXXX"
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
            </div>
            <div>
              <label htmlFor="ed-address" className="block text-xs font-medium mb-1">
                સરનામું
              </label>
              <input
                id="ed-address"
                type="text"
                value={data.ad}
                onChange={(e) => updateField('ad', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="ed-map" className="block text-xs font-medium mb-1">
                Google Maps લિંક
              </label>
              <input
                id="ed-map"
                type="url"
                value={data.map}
                onChange={(e) => updateField('map', e.target.value)}
                placeholder="https://maps.google.com/?q=..."
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="ed-photo" className="block text-xs font-medium mb-1">
                  કપલ ફોટો URL (વૈકલ્પિક)
                </label>
                <input
                  id="ed-photo"
                  type="url"
                  value={data.ph}
                  onChange={(e) => updateField('ph', e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
              <div>
                <label htmlFor="ed-vphoto" className="block text-xs font-medium mb-1">
                  સ્થળ ફોટો URL (વૈકલ્પિક)
                </label>
                <input
                  id="ed-vphoto"
                  type="url"
                  value={data.vp}
                  onChange={(e) => updateField('vp', e.target.value)}
                  placeholder="https://..."
                  className={inputClass}
                  style={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* Events & Color Swatches */}
          <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--theme-hairline)' }}>
            <div className="flex items-center justify-between">
              <h3
                className="text-xs font-semibold"
                style={{ color: 'var(--theme-primary-deep)' }}
              >
                લગ્ન પ્રસંગો ({data.ev.length})
              </h3>
              <button
                type="button"
                onClick={addEvent}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#fcf8f1]"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>પ્રસંગ ઉમેરો</span>
              </button>
            </div>

            <div className="space-y-3">
              {data.ev.map((ev, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border p-3.5 space-y-2.5"
                  style={{
                    borderColor: 'var(--theme-hairline)',
                    backgroundColor: 'rgba(255,255,255,0.72)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: 'var(--theme-gold-deep)' }}
                    >
                      પ્રસંગ 0{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeEvent(idx)}
                      aria-label={`પ્રસંગ ${idx + 1} કાઢો`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>કાઢો</span>
                    </button>
                  </div>

                  <input
                    type="text"
                    value={ev.n}
                    onChange={(e) => updateEvent(idx, { n: e.target.value })}
                    placeholder="પ્રસંગનું નામ"
                    className={inputClass}
                    style={inputStyle}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      value={ev.d}
                      onChange={(e) => updateEvent(idx, { d: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                    <input
                      type="time"
                      value={ev.t}
                      onChange={(e) => updateEvent(idx, { t: e.target.value })}
                      className={inputClass}
                      style={inputStyle}
                    />
                  </div>

                  <input
                    type="text"
                    value={ev.dc}
                    onChange={(e) => updateEvent(idx, { dc: e.target.value })}
                    placeholder="ડ્રેસ કોડ"
                    className={inputClass}
                    style={inputStyle}
                  />

                  {/* Color Swatches */}
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-2">
                      {(ev.c || []).map((hex, sIdx) => (
                        <button
                          key={`${hex}-${sIdx}`}
                          type="button"
                          onClick={() => removeSwatch(idx, sIdx)}
                          title={`${hex} કાઢવા ટેપ કરો`}
                          aria-label={`રંગ ${hex} કાઢો`}
                          className="group relative h-6 w-6 cursor-pointer rounded-full border border-white shadow ring-1 ring-black/20"
                          style={{ backgroundColor: hex }}
                        >
                          <span className="absolute inset-0 hidden items-center justify-center rounded-full bg-black/50 text-[10px] text-white group-hover:flex">
                            ×
                          </span>
                        </button>
                      ))}
                      <label
                        title="નવો રંગ પસંદ કરો"
                        className="flex h-6 cursor-pointer items-center gap-1 rounded-full border border-dashed px-2 text-[10px] font-medium"
                        style={{
                          borderColor: 'var(--theme-gold)',
                          color: 'var(--theme-primary-deep)',
                        }}
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                        <input
                          type="color"
                          defaultValue="#a61c5c"
                          onChange={(e) => addSwatch(idx, e.target.value)}
                          className="sr-only"
                        />
                        <span>રંગ</span>
                      </label>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {SWATCH_PRESETS.slice(0, 6).map((preset) => (
                        <button
                          key={preset.hex}
                          type="button"
                          onClick={() => addSwatch(idx, preset.hex)}
                          title={preset.name}
                          aria-label={`${preset.name} ઉમેરો`}
                          className="h-4.5 w-4.5 cursor-pointer rounded-full border border-white shadow-sm ring-1 ring-black/15 transition-transform hover:scale-110"
                          style={{ backgroundColor: preset.hex }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Shareable URL Footer */}
        <div
          className="border-t px-5 py-4 space-y-2.5"
          style={{
            borderColor: 'var(--theme-hairline)',
            backgroundColor: 'var(--theme-ivory-deep)',
          }}
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              aria-label="શેર કરી શકાય તેવી કંકોત્રી લિંક"
              value={shareUrl}
              className="min-w-0 flex-1 rounded-xl border bg-white px-3 py-2 text-[11px] font-mono text-gray-700"
              style={{ borderColor: 'var(--theme-hairline)' }}
            />
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#fcf8f1]"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'કૉપી થઈ!' : 'કૉપી'}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full cursor-pointer rounded-xl border py-2 text-xs font-semibold transition-colors hover:bg-black/5"
            style={{
              borderColor: 'var(--theme-gold)',
              color: 'var(--theme-primary-deep)',
            }}
          >
            સેવ કરીને કંકોત્રી જુઓ
          </button>
        </div>
      </div>
    </div>
  );
}

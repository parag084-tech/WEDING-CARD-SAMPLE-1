import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGoogleCalendarUrl,
  buildShareUrl,
  buildWhatsAppRsvpUrl,
  decodeInvitation,
  DEFAULT_GUJARATI_INVITATION,
  encodeInvitation,
  formatGujaratiDate,
  formatGujaratiTime,
  getCountdown,
  getMonogram,
  sanitizeExternalUrl,
  sanitizeHexColor,
} from './invitationHash';

test('encodes and decodes Gujarati Unicode invitation payload via URL hash safely', () => {
  const encoded = encodeInvitation(DEFAULT_GUJARATI_INVITATION);
  assert.ok(encoded.length > 20);
  const decoded = decodeInvitation(`#c=${encoded}`);
  assert.ok(decoded !== null);
  assert.equal(decoded.a, 'આદિત્ય');
  assert.equal(decoded.b, 'જીરી');
  assert.equal(decoded.fam, 'પટેલ અને શાહ પરિવાર');
  assert.equal(decoded.th, 'rani');
  assert.equal(decoded.ev.length, 4);
  assert.equal(decoded.ev[0].n, 'પીઠી (હળદર)');
  assert.deepEqual(decoded.ev[0].c, ['#f4c430', '#f08c2b']);
});

test('decodes legacy ASCII Venomstech shaadi card hash payload accurately', () => {
  const sampleHash =
    '#c=eyJhIjoiQWRpdHlhIiwiYiI6IkplZXJ5IiwiZmFtIjoiIiwiZGF0ZSI6IjIwMjYtMTItMjYiLCJ0aW1lIjoiMTk6MzAiLCJldiI6W3sibiI6IkhhbGRpIiwiZCI6IiIsInQiOiIxMDowMCIsImRjIjoiUGVlbGEsIGhhbGRpIHdhbGEgcmFuZyIsImMiOlsiI2Y0YzQzMCJdfSx7Im4iOiJNZWhlbmRpIiwiZCI6IiIsInQiOiIxNzowMCIsImRjIjoiSGFyYSwgbWVoZW5kaSB3YWxhIHJhbmciLCJjIjpbIiMzZTdkM2EiXX0seyJuIjoiU2FuZ2VldCIsImQiOiIiLCJ0IjoiMjA6MDAiLCJkYyI6IkNoYW1ha2RhYXIsIHNlcXVpbnMgJiBnbGFtIiwiYyI6WyIjMmIyYTZiIl19LHsibiI6IlNoYWFkaSIsImQiOiIiLCJ0IjoiMTk6MzAiLCJkYyI6IlRyYWRpdGlvbmFsLCBwYXN0ZWwgeWEgcmFuaSBwaW5rIiwiYyI6WyIjZTlhN2MwIl19XSwidm4iOiIiLCJhZCI6IiIsIm1hcCI6IiIsImJsIjowLCJ0aCI6InJhbmkiLCJwaCI6IiIsImNwIjoiIiwidnAiOiIiLCJmbSI6IiIsIndhIjoiIiwiZGF5IjpbXSwic3QiOltdfQ';
  const decoded = decodeInvitation(sampleHash);
  assert.ok(decoded !== null);
  assert.equal(decoded.a, 'Aditya');
  assert.equal(decoded.b, 'Jeery');
  assert.equal(decoded.date, '2026-12-26');
  assert.equal(decoded.bl, 0);
  assert.equal(decoded.ev[2].n, 'Sangeet');
  assert.deepEqual(decoded.ev[2].c, ['#2b2a6b']);
});

test('returns null on corrupted hash input', () => {
  assert.equal(decodeInvitation('#c=not-valid-base64!!!'), null);
  assert.equal(decodeInvitation(''), null);
});

test('formats Gujarati dates and times correctly', () => {
  const dateInfo = formatGujaratiDate('2026-12-26');
  assert.equal(dateInfo.weekday, 'શનિવાર');
  assert.equal(dateInfo.dayNum, '26');
  assert.equal(dateInfo.monthYear, 'ડિસેમ્બર 2026');

  assert.equal(formatGujaratiTime('10:00'), 'સવારે 10 વાગ્યે');
  assert.equal(formatGujaratiTime('17:00'), 'સાંજે 5 વાગ્યે');
  assert.equal(formatGujaratiTime('19:30'), 'સાંજે 7:30 વાગ્યે');
  assert.equal(formatGujaratiTime('20:00'), 'રાત્રે 8 વાગ્યે');
});

test('calculates countdown for future and past dates', () => {
  const targetNow = new Date(2026, 11, 25, 19, 30, 0).getTime();
  const future = getCountdown('2026-12-26', '19:30', targetNow);
  assert.equal(future.isPast, false);
  assert.equal(future.days, 1);
  assert.equal(future.hours, 0);

  const past = getCountdown('2026-12-20', '19:30', targetNow);
  assert.equal(past.isPast, true);
  assert.equal(past.days, 0);
});

test('sanitizes external URLs and hex color swatches', () => {
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '');
  assert.equal(
    sanitizeExternalUrl('https://maps.google.com/?q=Ahmedabad'),
    'https://maps.google.com/?q=Ahmedabad'
  );
  assert.equal(sanitizeHexColor('#f4c430'), '#f4c430');
  assert.equal(sanitizeHexColor('bad-color', '#111111'), '#111111');
});

test('builds monogram, WhatsApp RSVP link, and Google Calendar link properly', () => {
  assert.equal(
    getMonogram({ ...DEFAULT_GUJARATI_INVITATION, a: 'Aditya', b: 'Jeery', cp: '' }),
    'AJ'
  );
  assert.equal(
    getMonogram({ ...DEFAULT_GUJARATI_INVITATION, cp: 'A&J' }),
    'A&J'
  );
  const waUrl = buildWhatsAppRsvpUrl(
    { ...DEFAULT_GUJARATI_INVITATION, wa: '+91 98765 43210' },
    { status: 'yes', guests: 3, guestName: 'મહેતા પરિવાર', note: 'ખૂબ ખૂબ અભિનંદન' }
  );
  assert.ok(waUrl.startsWith('https://wa.me/919876543210?text='));
  assert.ok(decodeURIComponent(waUrl).includes('3 વ્યક્તિ'));

  const calUrl = buildGoogleCalendarUrl(DEFAULT_GUJARATI_INVITATION);
  assert.ok(calUrl.startsWith('https://calendar.google.com/calendar/render?'));
  assert.ok(calUrl.includes('20270124T193000'));
  assert.ok(calUrl.includes('Asia%2FKolkata'));

  const share = buildShareUrl(DEFAULT_GUJARATI_INVITATION, 'https://example.com', '/');
  assert.ok(share.startsWith('https://example.com/#c='));
});

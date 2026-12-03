import { event } from './site';

export interface DetailBlock {
  index: string;
  label: string;
  lines: string[];
  note?: string;
  link?: { label: string; href: string };
}

/**
 * Section 3 — four blocks, same shape as the WTSFest reference.
 *
 * Rewritten for the virtual format in Dec 2026. The wording of the "Where",
 * "Ticket includes" and "Bring" blocks comes from the client's virtual-event
 * copy doc. Lunch and coffee came off: attendees eat at home, and the doc
 * says only that lunch breaks are built in.
 */
export const details: DetailBlock[] = [
  {
    index: '01',
    label: 'Date & Time',
    lines: [event.dateLine, event.timeLine],
    note: 'Lunch breaks are built in; plan your own meal.',
  },
  {
    index: '02',
    label: 'Where',
    lines: [event.format],
    note: event.formatDetail,
  },
  {
    index: '03',
    label: 'Ticket includes',
    lines: [
      'Both live virtual workshop days',
      'Breakout rooms with other owners',
      'Guided work on your 2027 One-Page Strategic Plan',
      'Worksheets and materials, sent ahead of time',
    ],
  },
  {
    index: '04',
    label: 'Bring',
    lines: [
      'Your laptop and reliable internet.',
      'Your numbers, pricing and sales.',
      'The decisions you want help working through.',
    ],
    note: 'Built for established owners — 1+ year in business.',
  },
];

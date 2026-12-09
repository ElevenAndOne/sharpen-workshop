import { event } from './site';

export interface Tier {
  id: string;
  name: string;
  price: number;
  /** Per-tier checkout URL; falls back to `links.checkout` when absent. */
  href?: string;
  window: string;
  cta: string;
  featured: boolean;
}

/**
 * One tier. Early Bird ($395) closed on Nov. 30, 2026 and was taken off the
 * page entirely in Dec 2026 (card, countdown, price switch and the link to
 * its GoHighLevel funnel page) so nothing can send a buyer to a closed
 * offer. The virtual-format pricing ($295 / 3 x $105, still awaiting client
 * confirmation) replaces this once its GHL products exist.
 */
export const tiers: Tier[] = [
  {
    id: 'regular',
    name: 'Regular',
    price: 495,
    href: 'https://c.chefdeb.com/sharpen-2027-regular',
    window: `Registration closes ${event.registrationClosesLabel}`,
    cta: 'Register — $495',
    featured: false,
  },
];

/** The price every static CTA quotes. */
export const ticketPrice = tiers[0].price;

/**
 * Section 5 — Bring a Colleague.
 *
 * This was a coupon code (`BAC`) the buyer typed at checkout. It is now a real
 * two-seat product instead, on the client's decision in Sept 2026.
 *
 * The reason is arithmetic rather than taste: GoHighLevel coupons discount the
 * whole order, so a 50% code on a two-seat order would have halved *both*
 * tickets — $395 instead of $592.50, costing $197.50 every time it was used.
 * A fixed-amount code priced for two seats would have applied to one-seat
 * orders as well. A product priced at $395 + half of $395 states the offer
 * exactly and cannot be misapplied.
 *
 * There is no discount code on this site any more, and none should return
 * without checking how the platform actually applies it.
 */
export const bringAColleague = {
  heading: 'The best ideas from SHARPEN rarely stay at SHARPEN.',
  body: 'Bring your business partner or your GM. Work through it together and finish with a shared plan instead of a summary.',
  offer: 'Two seats for $592.50',
  note: 'Second ticket half off',
  cta: 'Bring a colleague — $592.50',
  href: 'https://c.chefdeb.com/sharpen-2027-bring-a-colleague',
} as const;

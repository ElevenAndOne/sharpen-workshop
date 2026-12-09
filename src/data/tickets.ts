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
 * offer.
 *
 * New pricing, confirmed by the client on 9 Dec 2026: $295 paid in full, or
 * 2 monthly payments of $155. The client asked for the page to stay at $495
 * until checkout charges the new prices, so it changes here only once the
 * GoHighLevel products exist.
 *
 * The two-seat Bring a Colleague product ($592.50) came off the page on the
 * same date, also at the client's request.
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

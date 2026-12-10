import { event } from './site';

export interface Tier {
  id: string;
  name: string;
  price: number;
  /** Shown after the price, e.g. "× 2 monthly payments". */
  priceSuffix?: string;
  /** Per-tier checkout URL; falls back to `links.checkout` when absent. */
  href?: string;
  window: string;
  cta: string;
  featured: boolean;
}

/**
 * Virtual-format pricing, confirmed by the client on 9 Dec 2026 and live on
 * the page from 10 Dec 2026: $295 paid in full, or 2 monthly payments of
 * $155. Both are GoHighLevel payment links Bridget (ShuBu) set up on 9 Dec.
 * The old $495 Regular funnel page on c.chefdeb.com was taken down on the GHL
 * side (it returns 404), so the page switched the same day.
 *
 * Early Bird ($395) closed on Nov. 30, 2026 and Bring a Colleague ($592.50)
 * was dropped at the client's request on 9 Dec 2026; neither is on the page.
 */
export const tiers: Tier[] = [
  {
    id: 'pay-in-full',
    name: 'Pay in full',
    price: 295,
    href: 'https://link.fastpaydirect.com/payment-link/6b0dcb70906a8b62055db19a',
    window: `Registration closes ${event.registrationClosesLabel}`,
    cta: 'Register — $295',
    featured: true,
  },
  {
    id: 'payment-plan',
    name: 'Payment plan',
    price: 155,
    priceSuffix: '× 2 monthly payments',
    href: 'https://link.fastpaydirect.com/payment-link/6b0dcbec21a48a3872d2aa1b',
    window: `Registration closes ${event.registrationClosesLabel}`,
    cta: 'Register — 2 × $155',
    featured: false,
  },
];

/** The price every static CTA quotes: paid in full. */
export const ticketPrice = tiers[0].price;

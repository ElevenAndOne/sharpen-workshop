/** Single source of truth for event facts, links and navigation. */

/**
 * The sponsorship package as supplied by the client. Imported rather than
 * hard-coded so a missing file fails the build instead of shipping a 404,
 * and so the emitted URL is content-hashed when a new edition replaces it.
 */
import sponsorPackagePdf from '../assets/files/sharpen-2026-sponsorship-opportunities-package.pdf?url';

/*
 * The 2027 agenda deck (`src/assets/files/sharpen-2027-agenda.pdf`) is no
 * longer linked. It describes the in-person event — the Fort Worth venue,
 * travel, hotels, the welcome dinner, a 5 pm finish and the closing breakout
 * sessions — all of which came off the page when SHARPEN moved to Zoom in
 * Dec 2026. Linking it would undo that. When the client supplies a virtual
 * edition, replace the file, import it here with `?url` (so a missing file
 * fails the build and the URL is content-hashed) and set `links.agendaPdf`;
 * the download buttons reappear on their own.
 */

export const event = {
  name: 'SHARPEN 2027',
  edition: '11th Annual',
  tagline: 'No B.S. Coaching for Food, Beverage & Hospitality Business Owners',
  dateLine: 'Thurs. Jan. 28 – Fri. Jan. 29, 2027',
  dateShort: 'Jan. 28–29, 2027',
  timeLine: '9:00 am – 4:00 pm CST both days',
  /**
   * SHARPEN moved from Fort Worth to Zoom in Dec 2026 (Bridget, "Sharpen
   * Landing Page Update", 2 Dec 2026). Every venue, travel and seat-count
   * reference came off the page with it — the client's copy doc says not to
   * use the old 50-seat capacity — so nothing here names a city.
   */
  format: 'Live on Zoom',
  formatDetail: 'No flights to book. No trip required — take part from wherever you are.',
  /** Registration hard close. */
  registrationClosesLabel: 'Jan. 6, 2027',
  registrationClosesAt: '2027-01-06T23:59:00-06:00',
  /**
   * Hero copy. The headline pair leads; the subhead names the audience. The
   * `lines` below still match chefdeb.com/sharpen-2027/ verbatim; `heading`
   * and `body` no longer do — see the note on them.
   */
  hero: {
    /* Non-breaking space keeps the wrap on the sentence break, not after "A". */
    headline: 'Two days. A\u00A0different 2027.',
    subhead:
      "The must attend event for Food, Beverage & Hospitality leaders shaping what's next.",
    /* Supplied verbatim by the client via Bridget, ClickUp 869eu5rhz, Sept
       2026, marked ASAP. It replaces the Power of One lead ("The fastest money
       in your business is already in your numbers" + the price/cost/volume
       levers), which came from the earlier Sept 2026 steer that "all business
       owners want to know is how much money will it make me and how fast."
       The new copy trades that specificity for the broader promise — steady
       growth, repeat clients, a business that serves the owner's life. Still
       no earnings figure, because none has ever been supplied.

       The client's sentence ran "…not by accident.In two days…" with the space
       missing; that is a typo, not a line break, and is fixed here. The rest
       is untouched. */
    heading: 'Build a business that grows on purpose, not by accident.',
    body: "In two days you'll leave with a plan for steady, reliable growth and a way to keep clients coming, so your business works for your life instead of running it.",
    /* Chef Deb's trademarked program phrase, which the client closed the hero
       copy with. Set on its own line rather than trailing the sentence: it is
       a sign-off, not a clause. */
    signature: 'From the Stove to CEO\u2122',
    lines: [
      /* First sentence from the client's virtual-event copy doc, Dec 2026;
         it replaced "Fifty seats." when the seat count came off. */
      'Two days live on Zoom, with breakout rooms and other owners working alongside you. No fluff. Nobody selling you a course from the stage.',
      "Because there is no ONE plan for ALL food, beverage and hospitality businesses — you'll leave with yours, written down and prioritized for 2027.",
    ],
  },
  /** Early Bird window. Regular opens the morning after it closes. */
  earlyBirdEndsLabel: 'Nov. 30',
  earlyBirdEndsAt: '2026-11-30T23:59:00-06:00',
  regularOpensLabel: 'Dec. 1, 2026',
} as const;

export const links = {
  /**
   * Priority #1 from the brief — the general "buy" URL. Used by the announcement
   * ticker, hero, video band, footer, final CTA, the JSON-LD offer and llms.txt.
   * TicketBox does NOT use it; each tier carries its own link (see tickets.ts).
   *
   * Now a GoHighLevel funnel page on the client's own `c.chefdeb.com`,
   * replacing Thrivecart. The client asked for this on 10 Sept 2026:
   * Thrivecart takes the money but leaves no contact record, and GHL creates
   * the contact on purchase, which is what makes tags, the registrant list and
   * the reminder sequence possible. These replaced the interim
   * `link.fastpaydirect.com` payment links in Sept 2026 — same products and
   * prices, but branded and on the client's domain.
   *
   * This points at **Early Bird**, which is correct until Nov. 30, 2026 and
   * wrong on Dec. 1. These are static CTAs baked at build time, so unlike
   * PriceTag and TicketBox they cannot flip themselves. Two things must happen
   * before Dec. 1, and neither is optional:
   *
   *   1. Unpublish or gate the Early Bird funnel step in GHL, so that after
   *      Nov. 30 it stops taking money instead of quietly selling a $495 seat
   *      for $395. Fail closed, not open.
   *   2. Swap this line to the Regular page, or replace both with one checkout
   *      page that offers whichever tier is open — which is what the client
   *      originally described in their Loom, and the better end state.
   *
   * See docs/ghl-checkout.md.
   */
  checkout: 'https://c.chefdeb.com/sharpen-2027-early-bird',
  /** Null until a virtual edition of the agenda PDF exists — see the note at the top of this file. */
  agendaPdf: null as string | null,
  sponsorEnquiry:
    'mailto:bianca@chefdeb.com?subject=Sharpen%202027%20Sponsorship%20Inquiry',
  /**
   * NOTE: the supplied deck is the 2026 edition — 10th Annual, Jan. 14-17
   * 2026 dates, and 2026 tier prices ($2,000 presenting / $750 gold / $300
   * silver). What a sponsorship *includes* still holds, so it is linked, but
   * the page labels it by its own year so nobody reads last year's pricing as
   * this year's. Swap in the 2027 deck and this is the only line to change.
   */
  sponsorPackage: sponsorPackagePdf,
  sponsorPackageYear: '2026',
  home: 'https://chefdeb.com/',
  /**
   * Kept as the video band's safety net: if `video.src` is ever set back to
   * null, VideoEmbed falls back to sending people here rather than showing an
   * empty slot.
   */
  instagram: 'https://www.instagram.com/chefdebcoaching',
} as const;

/**
 * The film the video band plays.
 *
 * This is the client's own SHARPEN 2026 recap (Drive `1Kva9Dhl…`, "Chef Deb -
 * Sharpen 2026 (Full)") — real footage of the room, attendee interviews and
 * the closing card. It replaces the borrowed Global Culinary Conference talk
 * that stood in while no SHARPEN footage existed.
 *
 * Self-hosted rather than embedded. The supplied master is a 12 Mbps export,
 * 245MB for 2:46; re-encoded at CRF 26 with a 3 Mbps ceiling it is 36MB with
 * no visible loss at the size this slot paints, which is small enough to
 * serve ourselves. That keeps the page free of a third-party player and its
 * cookies, and keeps the poster and controls on-brand. `VideoEmbed` still
 * loads nothing until someone presses play, so the 36MB is only ever paid by
 * a visitor who asked for it.
 *
 * The poster is a frame of the room at 1:10, pulled from the 12 Mbps master
 * rather than from our own re-encode so the still carries no compression the
 * video's bitrate introduced.
 */
export const video = {
  src: '/video/sharpen-2026-recap.mp4',
  title: 'SHARPEN 2026',
  /** Credited under the player, so the year is never ambiguous. It said
      "Fort Worth, Texas" until SHARPEN 2027 moved to Zoom; naming the city
      under the film would now read as this year's venue. */
  context: "Last year's workshop",
  runtime: '2:46',
} as const;

export const nav = [
  { label: 'The Details', href: '#details' },
  { label: 'Tickets', href: '#tickets' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Sponsors', href: '#sponsor' },
  { label: 'FAQ', href: '#faq' },
] as const;

export interface Contact {
  name: string;
  role?: string;
  email: string;
  phone: string;
  phoneHref: string;
}

/**
 * Bianca runs registration and is the first line for attendee questions.
 * Chef Deb's own email and phone came off at the client's request (Sept 2026),
 * so Bianca is the only contact the page publishes.
 */
export const contacts: Contact[] = [
  {
    name: 'Bianca Russano',
    role: 'Client & Event Manager & Culinary Coach',
    email: 'bianca@chefdeb.com',
    phone: '973.879.4557',
    phoneHref: 'tel:+19738794557',
  },
];

/** Verified against the links in chefdeb.com's own header. */
export const social = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/chefdebcoaching' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/chef-deb' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/chefdebcoaching' },
] as const;

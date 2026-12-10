# SHARPEN 2027 — landing page

Landing page for **SHARPEN 2027**, Chef Deb Coaching's 11th annual two-day strategic-planning workshop for food, beverage and hospitality business owners (Jan. 28–29, 2027, live on Zoom — it was in Fort Worth, TX until the client moved it online in Dec 2026; see PRODUCT.md). Built by 11&1 for ShuBu Creative.

Content source of truth: the client's live page at <https://chefdeb.com/sharpen-2027/>. Design decisions are recorded in [DESIGN.md](DESIGN.md); product facts in [PRODUCT.md](PRODUCT.md).

## Stack

- **Astro 7** (static output) with **React 19** islands for the interactive pieces
- **Tailwind v4** with a custom, desktop-first breakpoint system: `desktop` (base) → `tablet:` ≤1279 → `landscape:` ≤1023 → `portrait:` ≤767
- **Mulish** self-hosted via `@fontsource-variable/mulish`
- Images optimised at build through `astro:assets` (AVIF/WebP, responsive `srcset`)

## Run it

```sh
npm install
npx astro dev --background   # http://localhost:4321 (honours $PORT)
npx astro dev stop
npm run build                # -> dist/
npm run preview
```

## How the page is put together

```
src/
  data/          all copy, pricing, agenda, FAQ — the only place content lives
  layouts/       Layout.astro: head, fonts, event JSON-LD, direction contract, reveal script
  components/
    layout/      Section (position:relative holder, tone, rhythm) + Container (max-width, gutters)
    ui/          Button, Badge, ImageFrame, SectionHeading, Logo, SocialIcon…
    sections/    one file per section, top to bottom of the page
    islands/     React: SiteNav (drawer), TicketBox, Countdown, PriceTag, AgendaTabs, FaqAccordion, VideoEmbed
  styles/        global.css — tokens, breakpoints, motion utilities
  assets/images/ brand photography (harvested from chefdeb.com)
```

Every section is `<Section><Container>…</Container></Section>`. Anything decorative or full-bleed (a photograph, a scrim) sits **between** the two.

### Things that change on their own
- **Countdown** runs to the registration close (Jan. 27, 2027, moved from Jan. 6 on 9 Dec 2026). Early Bird ($395, closed Nov. 30, 2026) and its date-driven switchover were removed from the code in Dec 2026; since 10 Dec 2026 the page sells $295 paid in full or 2 monthly payments of $155, and every static CTA reads `ticketPrice` ($295) from `src/data/tickets.ts`.

### Things waiting on the client
- 2026 room photography (the hero uses a 2024 SHARPEN photo carrying a photographer credit — confirm rights)
- ~~**DNS.**~~ Settled. `sharpen.chefdeb.com` resolves as of 14 Sept 2026 — CNAME to Vercel — and serves this build over HTTPS. It had returned NXDOMAIN through 11 Sept. Checkout never depended on it: the GHL funnel domain `c.chefdeb.com` was already live.
- **The payment plan's 2-payment limit.** The $155 link checks out as "$155.00 / month" with "You can always cancel your subscription"; confirm in GHL that the price stops after 2 payments, and whether the plan should close early enough for the second payment to land before the event. See [docs/ghl-checkout.md](docs/ghl-checkout.md).
- **What happens to `chefdeb.com/sharpen-2027/`.** That WordPress page is live and carries the same content. Once this build is published, two URLs will compete for the same searches. Whoever owns the decision needs to pick one: either retire the WordPress page and 301 it here, or leave it as the primary and have this page canonicalise to it. Until that is settled this page self-canonicalises, which is the right default for the page that is going live but is not a substitute for the decision.

## SEO and share metadata

`src/layouts/Layout.astro` holds the head: title and description (kept to ~60 and ~155 characters so neither is truncated in results), the full Open Graph and Twitter set, and one JSON-LD `@graph` linking Organization → WebSite → WebPage → BusinessEvent → FAQPage by `@id`. The FAQ nodes are generated from `src/data/faq.ts`, so answers cannot drift from what the page renders.

Three generated endpoints sit alongside it: `robots.txt` (answer-engine crawlers explicitly allowed — see the note in that file), `sitemap.xml`, and `llms.txt`, a Markdown brief of the event built from the same data layer.

Icons and the share card are generated, not hand-drawn:

```sh
node scripts/generate-brand-assets.mjs
```

The icon glyph is the knife-"A" lifted out of the client's own SHARPEN wordmark; the share card reuses the hero's photograph and composition. Re-run after changing either. The script downloads the Mulish variable TTF into `node_modules/.cache` on first run, because librsvg cannot read the woff2 the site ships.

## Checkout
Checkout moved off Thrivecart and onto **GoHighLevel** — the client's decision on 10 Sept 2026, because Thrivecart leaves no contact record and GHL is what gives them tags, a registrant list and reminders. Since 10 Dec 2026 (virtual-format pricing) it runs on two GHL payment links that Bridget set up on 9 Dec:

| Tier | Price | URL |
|---|---|---|
| Pay in full | $295 | `https://link.fastpaydirect.com/payment-link/6b0dcb70906a8b62055db19a` |
| Payment plan | 2 × $155 monthly | `https://link.fastpaydirect.com/payment-link/6b0dcbec21a48a3872d2aa1b` |

The old funnel pages on `c.chefdeb.com` (`sharpen-2027-early-bird`, `-regular`, `-bring-a-colleague`) all returned 404 on 10 Dec 2026 and nothing links to them.

The static CTAs — announcement bar, hero, video band, footer, final CTA, JSON-LD, llms.txt — all read `links.checkout` in `src/data/site.ts`, which points at the $295 pay-in-full link. `TicketBox` uses the tier's own URL in `src/data/tickets.ts`. [docs/ghl-checkout.md](docs/ghl-checkout.md) has the account details, what exists and what is left.

There is **no discount code** on this site. `BAC` — second ticket half off — was retired on 11 Sept 2026 in favour of a two-seat product at $592.50, because GoHighLevel coupons discount the whole order and a 50% code would have halved both tickets rather than the second one. The client had that product taken off the page on 9 Dec 2026; nothing links to it now.

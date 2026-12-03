import Countdown from './Countdown';
import { useHasPassed } from '../../lib/useCountdown';

export interface TierData {
  id: string;
  name: string;
  badge?: string;
  priceWas?: number;
  price: number;
  href?: string;
  secondary?: { cta: string; href: string; note: string };
  opensAfterEarlyBird?: boolean;
  opensLabel?: string;
  window: string;
  cta: string;
  featured: boolean;
}

interface Props {
  tiers: TierData[];
  earlyBirdEndsAt: string;
  earlyBirdEndsLabel: string;
  registrationClosesAt: string;
  registrationClosesLabel: string;
  /** Used by any tier that doesn't carry its own checkout URL. */
  checkoutUrl: string;
  /** The two-seat option, named once and used for the closing line. */
  colleague: { offer: string; note: string; href: string };
  /** "SHARPEN 2027 · Jan. 28–29, 2027 · Live on Zoom" — stated on every card so
      the year is unmissable before the (older) checkout page loads. */
  eventDate: string;
}

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;

export default function TicketBox({
  tiers,
  earlyBirdEndsAt,
  earlyBirdEndsLabel,
  registrationClosesAt,
  registrationClosesLabel,
  checkoutUrl,
  colleague,
  eventDate,
}: Props) {
  /* Once Early Bird closes the block collapses to the Regular card and the
     clock switches to the hard registration close — exactly the behaviour the
     page outline asks for, handled here rather than by a manual edit. */
  const earlyBirdOver = useHasPassed(earlyBirdEndsAt);

  const visible = earlyBirdOver ? tiers.filter((t) => t.id !== 'early-bird') : tiers;
  const clockTarget = earlyBirdOver ? registrationClosesAt : earlyBirdEndsAt;
  const clockLabel = earlyBirdOver
    ? `Registration closes ${registrationClosesLabel}`
    : `Early Bird ends ${earlyBirdEndsLabel}`;

  return (
    <div className="flex flex-col items-center gap-14 landscape:gap-12">
      {/* ---- the cards ---- */}
      <div
        className={[
          'grid w-full gap-6',
          visible.length > 1
            ? 'max-w-[66rem] grid-cols-2 landscape:max-w-[34rem] landscape:grid-cols-1'
            : 'max-w-[34rem] grid-cols-1',
        ].join(' ')}
      >
        {visible.map((tier) => {
          /* Regular is on show but not on sale until Early Bird closes: the
             price is visible so the saving reads, the card is muted, and the
             CTA is a plain span — there is nothing to click, not a link that
             looks disabled. */
          const locked = !earlyBirdOver && !!tier.opensAfterEarlyBird;

          return (
            <div
              key={tier.id}
              className={[
                'flex flex-col p-10 tablet:p-9 portrait:p-7',
                tier.featured
                  ? 'bg-gray-900 text-white ring-1 ring-inset ring-white/10'
                  : locked
                    ? 'bg-gray-50 text-slate ring-1 ring-inset ring-line'
                    : 'bg-white text-ink ring-1 ring-inset ring-line',
              ].join(' ')}
              aria-disabled={locked || undefined}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className={['label', tier.featured ? 'text-white/60' : 'text-slate'].join(' ')}>
                  {tier.name}
                </h3>
                {tier.badge && (
                  <span className="label inline-flex shrink-0 items-center bg-gold px-2.5 py-1 text-gray-900">
                    {tier.badge}
                  </span>
                )}
                {locked && tier.opensLabel && (
                  <span className="label inline-flex shrink-0 items-center bg-gray-200 px-2.5 py-1 text-slate">
                    {tier.opensLabel}
                  </span>
                )}
              </div>

              <p className={['mt-3 text-body', tier.featured ? 'text-white/80' : 'text-slate'].join(' ')}>
                {eventDate}
              </p>

              <div className="mt-7 flex items-end gap-4">
                <span
                  className={[
                    'font-display text-price font-black',
                    locked ? 'text-slate-soft' : '',
                  ].join(' ')}
                >
                  {money(tier.price)}
                </span>
                {tier.priceWas && (
                  <span
                    className={[
                      'mb-2 font-display text-numeral leading-none font-black line-through',
                      tier.featured ? 'text-white/35' : 'text-slate-soft',
                    ].join(' ')}
                  >
                    {money(tier.priceWas)}
                  </span>
                )}
              </div>

              <p className={['label mt-5', tier.featured ? 'text-white/60' : 'text-slate'].join(' ')}>
                {tier.window}
              </p>

              {locked ? (
                <p className="label mt-9 inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-dashed border-line px-6 py-4.5 text-slate-soft portrait:py-4">
                  Not yet on sale
                </p>
              ) : (
                <a
                  href={tier.href ?? checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    'label mt-9 inline-flex w-full items-center justify-center gap-2 rounded-[2px] px-6 py-4.5 transition-colors duration-200 portrait:py-4',
                    tier.featured
                      ? 'bg-brand text-white hover:bg-brand-deep'
                      : 'border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white',
                  ].join(' ')}
                >
                  {tier.cta}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}

              {/* The two-seat option sits under the single-seat CTA rather than
                  beside it: one seat is the common case and stays the loud
                  button, and the pair reads as a choice instead of a pair of
                  equal demands. */}
              {!locked && tier.secondary && (
                <a
                  href={tier.secondary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={[
                    'label mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[2px] border px-6 py-4.5 transition-colors duration-200 portrait:py-4',
                    tier.featured
                      ? 'border-white/35 text-white hover:bg-white hover:text-gray-900'
                      : 'border-line text-slate hover:border-gray-900 hover:text-gray-900',
                  ].join(' ')}
                >
                  {tier.secondary.cta}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}

              {!locked && tier.secondary && (
                <p
                  className={[
                    'mt-3 text-center text-small',
                    tier.featured ? 'text-white/60' : 'text-slate-soft',
                  ].join(' ')}
                >
                  {tier.secondary.note}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* ---- the clock ---- */}
      <Countdown to={clockTarget} label={clockLabel} tone="dark" />

      {/* ---- the closing line ----
           The closing argument of the section, so it is the one line here set
           at display size — bigger than "Get your tickets" above it, which is
           only a label. Until Dec 2026 this was a scarcity line ("Only 50
           seats. When they're gone, they're gone."); the seat count came off
           when SHARPEN moved to Zoom, and the client's copy doc says not to
           use it. This sentence is the doc's own. "Two days" is the only red
           text on this grey ground, marked the way the seat count was.

           Portrait drops back to heading size, so a 375px column does not
           strand a one-word fragment on a line of its own. */}
      <div className="flex w-full flex-col items-center">
        <p className="max-w-[22ch] text-center font-display text-display font-black tracking-[-0.02em] text-balance text-ink-deep portrait:text-heading">
          Protect <span className="text-brand">two days</span> for the business that takes so much of your time.
        </p>

        <p className="mt-9 flex flex-wrap items-center justify-center gap-2.5 text-body text-slate portrait:mt-7">
          Bringing someone?
          <a
            href={colleague.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-brand decoration-2 underline-offset-4 hover:text-ink-deep"
          >
            {colleague.offer}
          </a>
          <span className="text-slate-soft">— {colleague.note.toLowerCase()}.</span>
        </p>
      </div>
    </div>
  );
}

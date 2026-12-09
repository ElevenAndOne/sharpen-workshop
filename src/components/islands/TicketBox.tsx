import Countdown from './Countdown';

export interface TierData {
  id: string;
  name: string;
  price: number;
  href?: string;
  window: string;
  cta: string;
  featured: boolean;
}

interface Props {
  tiers: TierData[];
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
  registrationClosesAt,
  registrationClosesLabel,
  checkoutUrl,
  colleague,
  eventDate,
}: Props) {
  /* Early Bird and its date-driven switchover were removed in Dec 2026; the
     box now shows whatever tiers it is given, counting down to the
     registration close. */
  const visible = tiers;
  const clockTarget = registrationClosesAt;
  const clockLabel = `Registration closes ${registrationClosesLabel}`;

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
        {visible.map((tier) => (
          <div
            key={tier.id}
            className={[
              'flex flex-col p-10 tablet:p-9 portrait:p-7',
              tier.featured
                ? 'bg-gray-900 text-white ring-1 ring-inset ring-white/10'
                : 'bg-white text-ink ring-1 ring-inset ring-line',
            ].join(' ')}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className={['label', tier.featured ? 'text-white/60' : 'text-slate'].join(' ')}>{tier.name}</h3>
            </div>

            <p className={['mt-3 text-body', tier.featured ? 'text-white/80' : 'text-slate'].join(' ')}>{eventDate}</p>

            <div className="mt-7 flex items-end gap-4">
              <span className="font-display text-price font-black">{money(tier.price)}</span>
            </div>

            <p className={['label mt-5', tier.featured ? 'text-white/60' : 'text-slate'].join(' ')}>{tier.window}</p>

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
          </div>
        ))}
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

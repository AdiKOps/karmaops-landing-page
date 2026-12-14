const quotes = [
  {
    quote: "Monday used to mean five exports. Now dispatch and accounting see the same gallons.",
    who: "VP Operations",
    where: "Regional fuel marketer",
  },
  {
    quote: "We didn’t buy another dashboard. We finally got software that matches how we load trucks.",
    who: "Owner",
    where: "Independent distributor",
  },
  {
    quote: "Tank alarms, cardlock exceptions, terminal tickets — one process instead of three inboxes.",
    who: "Controller",
    where: "Multi-yard distributor",
  },
  {
    quote: "Pricing and telematics stopped arguing. The custom reports settled it.",
    who: "Dispatch lead",
    where: "Commercial fueling network",
  },
];

function QuoteCard({
  quote,
  who,
  where,
  compact = false,
}: {
  quote: string;
  who: string;
  where: string;
  compact?: boolean;
}) {
  return (
    <figure
      className={`shrink-0 border-l-2 border-signal/80 pl-4 ${compact ? "pr-1" : "pl-5 pr-2"}`}
    >
      <blockquote
        className={`font-display font-semibold tracking-[-0.03em] text-white ${
          compact
            ? "text-[0.95rem] leading-snug sm:text-[1.05rem]"
            : "text-[1.2rem] leading-[1.25] sm:text-[1.35rem]"
        }`}
      >
        “{quote}”
      </blockquote>
      <figcaption className={`type-nav text-white/55 ${compact ? "mt-2 text-xs" : "mt-3"}`}>
        <span className="text-white/80">{who}</span>
        <span className="mx-2 text-white/25">·</span>
        {where}
      </figcaption>
    </figure>
  );
}

/** Compact vertical rotator — shows ~1–2 quotes under the product mock */
export function HeroTestimonials({
  compact = false,
}: {
  compact?: boolean;
}) {
  const loop = [...quotes, ...quotes];

  if (compact) {
    return (
      <div className="relative h-[9.5rem] overflow-hidden sm:h-[10.5rem]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-[#0a121c] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-[#0a121c] to-transparent" />
        <div className="hero-marquee-y flex flex-col gap-8 py-3">
          {loop.map((item, i) => (
            <QuoteCard key={`c-${i}`} {...item} compact />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0a121c] to-transparent sm:w-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0a121c] to-transparent sm:w-10" />
      <div className="hero-marquee-x flex w-max gap-12 py-2">
        {loop.map((item, i) => (
          <div key={`x-${i}`} className="w-[min(78vw,20rem)]">
            <QuoteCard {...item} />
          </div>
        ))}
      </div>
    </div>
  );
}

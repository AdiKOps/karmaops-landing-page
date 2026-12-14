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
}: {
  quote: string;
  who: string;
  where: string;
}) {
  return (
    <figure className="shrink-0 border-l-2 border-signal/80 pl-5 pr-2">
      <blockquote className="font-display text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.03em] text-white sm:text-[1.55rem] lg:text-[1.85rem]">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 type-nav text-white/55">
        <span className="text-white/80">{who}</span>
        <span className="mx-2 text-white/25">·</span>
        {where}
      </figcaption>
    </figure>
  );
}

export function HeroTestimonials() {
  const loop = [...quotes, ...quotes];

  return (
    <div className="relative h-full min-h-0 w-full">
      {/* Mobile / tablet: horizontal marquee */}
      <div className="relative overflow-hidden lg:hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0a121c] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0a121c] to-transparent" />
        <div className="hero-marquee-x flex w-max gap-14 py-2">
          {loop.map((item, i) => (
            <div key={`x-${i}`} className="w-[min(78vw,22rem)]">
              <QuoteCard {...item} />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: vertical marquee */}
      <div className="relative hidden h-full overflow-hidden lg:block">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#0a121c] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#0a121c] to-transparent" />
        <div className="hero-marquee-y flex flex-col gap-16 py-6">
          {loop.map((item, i) => (
            <QuoteCard key={`y-${i}`} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}

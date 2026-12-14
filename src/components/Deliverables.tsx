const items = [
  {
    title: "Reporting built for how you run",
    body: "Margin, inventory, gallons, exceptions, terminal and cardlock views — reports your ops team can trust, not another vendor dashboard you ignore.",
  },
  {
    title: "AI automations across departments",
    body: "Hand-offs between dispatch, pricing, accounting, and tank monitoring get automated. Less spreadsheet chasing. Fewer missed exceptions.",
  },
  {
    title: "Your systems connected into one process",
    body: "ERP, tank monitoring, telematics, dispatch, pricing, terminal feeds, HRIS, cardlock, and commercial networks — wired to your workflow, not a one-size template.",
  },
  {
    title: "Software you own",
    body: "Not another SaaS seat. Dedicated engineering around your uniqueness. Unlimited features for your process — improve it when the field changes.",
  },
];

export function Deliverables() {
  return (
    <section id="what-you-get" className="bg-paper px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
          If you landed here from our team
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
          Here is what you are getting.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          KarmaOps partners with fuel distributors and marketers who already know their
          process is different. We build the layer that generic platforms leave out.
        </p>

        <ol className="mt-14 space-y-0 border-t border-ink/10">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-3 border-b border-ink/10 py-9 md:grid-cols-12 md:gap-8"
            >
              <span className="font-display text-sm font-semibold text-signal md:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-semibold text-ink md:col-span-4 md:text-2xl">
                {item.title}
              </h3>
              <p className="text-base leading-relaxed text-muted md:col-span-7 md:text-lg">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

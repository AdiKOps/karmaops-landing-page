const steps = [
  {
    title: "We map your real process",
    body: "Not a demo script. Dispatch, pricing, inventory, accounting — how gallons and decisions actually move today.",
  },
  {
    title: "We connect what you already pay for",
    body: "Your ERP, monitors, telematics, and networks stay. We stop the copy-paste between them.",
  },
  {
    title: "We ship tools you control",
    body: "Reports, automations, and applications shaped to you — with a dedicated engineering team, not a ticket queue.",
  },
];

export function Engagement() {
  return (
    <section id="how" className="bg-paper px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
          How engagement works
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
          From sales conversation to working software.
        </h2>

        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title}>
              <p className="font-display text-sm font-semibold text-signal">
                Step {index + 1}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ul>

        <p className="mt-14 max-w-3xl border-l-2 border-signal pl-5 text-lg leading-relaxed text-ink">
          Modern AI cut the cost of building this kind of software to roughly one-sixth.
          Field-first companies can own capability that used to mean forever-renting a
          generic platform.
        </p>
      </div>
    </section>
  );
}

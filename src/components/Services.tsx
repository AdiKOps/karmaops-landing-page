const services = [
  {
    title: "Reporting & analytics",
    body: "Build the reports your operators actually need — from terminal feeds to margin views — without waiting on a vendor roadmap.",
  },
  {
    title: "AI-based automations",
    body: "Automate the repetitive glue between systems: exceptions, reconciliations, alerts, and handoffs that eat your day.",
  },
  {
    title: "Custom software",
    body: "Develop tools around your process. Unlimited features for how you work — improved as you see fit, with a dedicated engineering team.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-ink px-6 py-24 text-white md:px-8 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal">
          What we do
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-tight md:text-4xl">
          AI automations, reporting, analytics — and software that is yours.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist/75 md:text-lg">
          We help you connect multiple systems into one operational picture, then build what
          generic SaaS will not.
        </p>

        <ul className="mt-16 divide-y divide-white/10 border-y border-white/10">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="grid gap-4 py-10 md:grid-cols-12 md:items-start md:gap-8"
            >
              <span className="font-display text-sm text-signal md:col-span-1">
                0{index + 1}
              </span>
              <h3
                className="font-display text-xl font-semibold text-white md:col-span-4 md:text-2xl"
              >
                {service.title}
              </h3>
              <p className="text-base leading-relaxed text-mist/75 md:col-span-7 md:text-lg">
                {service.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

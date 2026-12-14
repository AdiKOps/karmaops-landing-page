const systems = [
  "ERP",
  "Record keeping",
  "HRIS",
  "Tank monitoring",
  "Telematics",
  "Dispatch",
  "Pricing feeds",
  "Terminal data",
  "Cardlock",
  "Commercial fueling networks",
];

export function Stack() {
  return (
    <section id="stack" className="bg-paper px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
            Connected ops
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
            Ten systems. One process you own.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Connect the fueling softwares you already run — then stop living in tabs and
            exports. You are not only operations; with a dedicated engineering team, you can
            become a tech company on your own terms.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((system) => (
            <li
              key={system}
              className="flex items-baseline gap-3 border-b border-ink/10 py-4 text-lg text-ink"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden />
              {system}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

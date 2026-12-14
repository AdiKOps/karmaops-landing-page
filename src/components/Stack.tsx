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
    <section id="stack" className="bg-ink px-6 py-20 text-white md:px-8 md:py-28">
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="type-eyebrow text-signal">Your stack</p>
          <h2 className="type-display mt-4 text-white">
            Bring the systems you already run. We make them work as one.
          </h2>
          <p className="type-lede mt-5 text-mist/75">
            Most fuel distributors juggle 8–10 tools. KarmaOps is the operations layer that
            connects them to your process — so your team stops living in exports and inboxes.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
          {systems.map((system) => (
            <li
              key={system}
              className="type-title flex items-baseline gap-3 border-b border-white/10 py-4 text-[1.05rem] font-medium text-mist"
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

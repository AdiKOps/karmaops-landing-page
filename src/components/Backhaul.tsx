export function Backhaul() {
  return (
    <section
      id="backhaul"
      className="relative overflow-hidden border-y border-white/10 bg-ink px-6 py-20 text-white md:px-8 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(47,158,154,0.12), transparent 45%), linear-gradient(300deg, rgba(240,162,2,0.1), transparent 40%)",
        }}
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-md border border-signal/40 bg-signal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-signal">
            Coming soon
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight md:text-5xl">
            Backhaul AI
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mist/80 md:text-xl">
            An AI-based multi-department, multi-agent platform for fuel distributors.
          </p>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-mist/60 md:pb-1">
          One platform. Multiple agents. Built for how fuel distribution actually runs across
          teams.
        </p>
      </div>
    </section>
  );
}

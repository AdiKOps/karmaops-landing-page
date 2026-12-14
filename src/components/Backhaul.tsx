export function Backhaul() {
  return (
    <section
      id="backhaul"
      className="relative overflow-hidden bg-ink px-6 py-20 text-white md:px-8 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(47,158,154,0.14), transparent 45%), linear-gradient(300deg, rgba(240,162,2,0.12), transparent 40%)",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-md border border-signal/40 bg-signal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-signal">
            Product · Coming soon
          </div>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight md:text-5xl">
            Backhaul AI
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-mist/85 md:text-xl">
            An AI-based multi-department, multi-agent platform for fuel distributors —
            agents that work across ops the way your teams already do.
          </p>
        </div>
        <div className="md:col-span-5 md:pb-1">
          <p className="text-sm leading-relaxed text-mist/65">
            Ask us about early access on your next call. Until then, we still deliver
            reporting, automations, and custom software on your stack today.
          </p>
        </div>
      </div>
    </section>
  );
}

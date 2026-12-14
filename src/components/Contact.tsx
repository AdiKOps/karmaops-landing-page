export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-ink-soft px-6 py-20 text-white md:px-8 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(240,162,2,0.2), transparent 70%)",
        }}
      />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-signal">
            Next step
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-5xl">
            You already started the conversation. Let&apos;s make it concrete.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mist/75">
            Reply to the email, book the follow-up, or write us directly. Bring the systems
            you use today — we&apos;ll show what reporting, automation, and custom software
            look like for your operation.
          </p>
        </div>
        <a
          href="mailto:info@karmaops.co?subject=Fuel%20distributor%20follow-up"
          className="shrink-0 rounded-md bg-signal px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-signal-deep"
        >
          Email info@karmaops.co
        </a>
      </div>
    </section>
  );
}

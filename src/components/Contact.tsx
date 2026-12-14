export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink-soft px-6 py-24 text-white md:px-8 md:py-32">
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
            Ready to own the software your process deserves?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mist/75">
            Tell us how you operate today. We&apos;ll show where custom reporting, AI
            automation, and dedicated engineering unlock the most leverage.
          </p>
        </div>
        <a
          href="mailto:info@karmaops.co"
          className="shrink-0 rounded-md bg-signal px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-signal-deep"
        >
          Email info@karmaops.co
        </a>
      </div>
    </section>
  );
}

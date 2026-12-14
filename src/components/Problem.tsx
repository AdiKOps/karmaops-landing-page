export function Problem() {
  return (
    <section id="problem" className="bg-paper px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">
            The gap
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
            SaaS was built for the average. Your process is not average.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-relaxed text-muted md:col-span-7 md:pt-8">
          <p>
            Legacy and modern platforms alike ship generic workflows for the fuel industry.
            Your uniqueness lives in the custom process those products never included.
          </p>
          <p>
            We are operations people first. We know that forcing your team into someone
            else&apos;s template costs more than a subscription fee — it costs speed, clarity,
            and control.
          </p>
          <p className="border-l-2 border-signal pl-5 text-ink">
            With modern AI and tooling, software cost has fallen to roughly{" "}
            <strong className="font-semibold">one-sixth</strong>. Field-first companies —
            fuel distributors and marketers — can own software for their process instead of
            renting a compromise.
          </p>
        </div>
      </div>
    </section>
  );
}

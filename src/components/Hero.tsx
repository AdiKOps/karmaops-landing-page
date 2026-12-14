import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-glow relative min-h-[100svh] overflow-hidden text-white"
    >
      <div className="hero-grid absolute inset-0" />
      <HeroVisual />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-6 pb-20 pt-28 md:px-8">
        <p className="animate-rise font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          KarmaOps
        </p>
        <h1 className="animate-rise-delay-1 mt-6 max-w-xl font-display text-2xl font-semibold leading-tight tracking-tight text-mist sm:text-3xl md:text-4xl">
          Own software shaped to your operations — not another generic subscription.
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-lg text-base leading-relaxed text-mist/80 md:text-lg">
          AI automations, reporting, and analytics that connect your fuel stack into one custom process you control.
        </p>
        <div className="animate-rise-delay-3 mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-md bg-signal px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-signal-deep"
          >
            Start a conversation
          </a>
          <a
            href="#services"
            className="rounded-md border border-mist/30 px-5 py-3 text-sm font-medium text-mist transition-colors hover:border-mist/60 hover:text-white"
          >
            See what we build
          </a>
        </div>
      </div>
    </section>
  );
}

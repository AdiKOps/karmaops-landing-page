import { HeroVisual } from "./HeroVisual";
import { Logo } from "./Logo";

export function Hero() {
  return (
    <section
      id="top"
      className="hero-glow relative min-h-[100svh] overflow-hidden text-white"
    >
      <div className="hero-grid absolute inset-0" />
      <HeroVisual />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-6 pb-20 pt-28 md:px-8">
        <div className="animate-rise">
          <Logo size="hero" />
        </div>
        <h1 className="animate-rise-delay-1 mt-6 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-mist sm:text-3xl md:text-4xl">
          Custom software, reporting, and AI automations for fuel distributors.
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-mist/80 md:text-lg">
          You keep your process. We connect your systems and build what generic fuel
          software never will — then you own it.
        </p>
        <div className="animate-rise-delay-3 mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-md bg-signal px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-signal-deep"
          >
            Continue the conversation
          </a>
          <a
            href="#what-you-get"
            className="rounded-md border border-mist/30 px-5 py-3 text-sm font-medium text-mist transition-colors hover:border-mist/60 hover:text-white"
          >
            See exactly what you get
          </a>
        </div>
      </div>
    </section>
  );
}

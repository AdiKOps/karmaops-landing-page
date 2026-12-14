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
          <Logo size="hero" tone="onDark" />
          <p className="type-eyebrow mt-3 text-white/55">KarmaOps since 2023</p>
        </div>
        <h1 className="type-hero animate-rise-delay-1 mt-6 max-w-2xl text-white">
          Custom software, reporting, and AI automations for fuel distributors.
        </h1>
        <p className="type-lede animate-rise-delay-2 mt-5 max-w-xl text-white/90">
          You keep your process. We connect your systems and build what generic fuel
          software never will. Then you own it.
        </p>
        <div className="animate-rise-delay-3 mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="#contact"
            className="type-button rounded-md bg-signal px-5 py-3 text-ink transition-colors hover:bg-signal-deep"
          >
            Continue the conversation
          </a>
          <a
            href="#what-you-get"
            className="type-button rounded-md border border-white/35 px-5 py-3 text-white transition-colors hover:border-white/70 hover:bg-white/5"
          >
            See exactly what you get
          </a>
        </div>
      </div>
    </section>
  );
}

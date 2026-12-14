import { HeroBackdrop } from "./HeroBackdrop";
import { HeroNetwork } from "./HeroNetwork";
import { HeroTestimonials } from "./HeroTestimonials";
import { Logo } from "./Logo";
import { ProductMock } from "./ProductMock";
import { SiteHeader } from "./SiteHeader";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden text-white lg:h-[100svh] lg:min-h-[640px]"
    >
      <HeroBackdrop />
      <SiteHeader />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 pb-10 pt-24 sm:px-6 sm:pb-12 sm:pt-28 md:px-8 lg:pb-8 lg:pt-24">
        <div className="grid min-h-0 flex-1 gap-8 lg:grid-cols-12 lg:gap-10 lg:overflow-hidden">
          {/* Left: copy + product */}
          <div className="flex min-h-0 flex-col justify-center lg:col-span-6 xl:col-span-5">
            <div className="animate-rise">
              <Logo size="hero" tone="onDark" />
              <p className="type-eyebrow mt-2.5 text-white/55 sm:mt-3">
                KarmaOps since 2023
              </p>
            </div>
            <h1 className="type-hero animate-rise-delay-1 mt-4 max-w-xl text-white sm:mt-5">
              Custom software, reporting, and AI automations for fuel distributors.
            </h1>
            <p className="type-lede animate-rise-delay-2 mt-3 max-w-md text-white/90 sm:mt-4">
              You keep your process. We connect your systems and build what generic fuel
              software never will. Then you own it.
            </p>
            <div className="animate-rise-delay-3 mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <a
                href="#contact"
                className="type-button rounded-md bg-signal px-4 py-2.5 text-ink transition-colors hover:bg-signal-deep sm:px-5 sm:py-3"
              >
                Continue the conversation
              </a>
              <a
                href="#what-you-get"
                className="type-button rounded-md border border-white/35 px-4 py-2.5 text-white transition-colors hover:border-white/70 hover:bg-white/5 sm:px-5 sm:py-3"
              >
                See exactly what you get
              </a>
            </div>

            <div className="animate-rise-delay-3 mt-8 hidden sm:block lg:mt-9">
              <ProductMock className="max-w-md xl:max-w-lg" />
            </div>
          </div>

          {/* Right: network + scrolling testimonials */}
          <div className="relative flex min-h-0 flex-col lg:col-span-6 xl:col-span-7">
            <div className="relative mb-5 flex justify-center sm:mb-6 lg:absolute lg:inset-0 lg:mb-0 lg:items-center lg:justify-end lg:pr-2">
              <HeroNetwork className="h-auto w-full max-w-[22rem] opacity-95 sm:max-w-[26rem] lg:max-w-[30rem] xl:max-w-[34rem]" />
            </div>

            <div className="relative z-10 min-h-[9.5rem] sm:min-h-[11rem] lg:ml-auto lg:h-full lg:w-[min(100%,24rem)] lg:rounded-lg lg:bg-[#0a121c]/72 lg:px-4 lg:backdrop-blur-[2px] xl:w-[26rem]">
              <HeroTestimonials />
            </div>

            <div className="mt-8 sm:hidden">
              <ProductMock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

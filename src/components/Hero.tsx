"use client";

import { useEffect, useRef, useState } from "react";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroRightStage } from "./HeroRightStage";

/**
 * Tall scroll track on large screens: sticky hero panel swaps the right-hand
 * graphic as you scroll, then releases into the sections below.
 */
export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const manualUntilRef = useRef(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const progress = scrolled / scrollable;

      // First half: product. Second half: network. Then user exits to next section.
      const next = progress < 0.48 ? 0 : 1;

      if (Date.now() < manualUntilRef.current) return;
      setIndex((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleIndexChange = (next: number) => {
    manualUntilRef.current = Date.now() + 2500;
    setIndex(next);
  };

  return (
    <section
      ref={trackRef}
      id="top"
      className="relative isolate text-white lg:h-[185vh]"
    >
      <div className="relative overflow-hidden lg:sticky lg:top-[3.75rem] lg:h-[calc(100svh-3.75rem)] lg:min-h-[580px]">
        <HeroBackdrop />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 md:px-8 lg:pb-8 lg:pt-8">
          <div className="grid min-h-0 flex-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:overflow-hidden xl:gap-10">
            <div className="flex min-h-0 flex-col justify-center lg:col-span-5">
              <p className="type-eyebrow animate-rise text-white/55">
                KarmaOps since 2023
              </p>
              <h1 className="type-hero animate-rise-delay-1 mt-4 max-w-xl text-white sm:mt-5">
                Custom Software Systems, AI Automation and Reportings for Fuel
                Distributors.
              </h1>
              <p className="type-lede animate-rise-delay-2 mt-3 max-w-md text-white/90 sm:mt-4">
                You keep your process. We connect your systems and build what generic
                fuel software never will. Then you own it.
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
            </div>

            <div className="relative flex min-h-0 flex-col justify-center lg:col-span-7">
              <HeroRightStage index={index} onIndexChange={handleIndexChange} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { HeroNetwork } from "./HeroNetwork";
import { ProductMock } from "./ProductMock";

const slides = [
  {
    id: "product",
    quote:
      "Monday used to mean five exports. Now dispatch and accounting see the same gallons.",
    who: "VP Operations",
    where: "Regional fuel marketer",
  },
  {
    id: "network",
    quote:
      "Tank alarms, cardlock exceptions, terminal tickets — one process instead of three inboxes.",
    who: "Controller",
    where: "Multi-yard distributor",
  },
] as const;

function Testimonial({
  quote,
  who,
  where,
}: {
  quote: string;
  who: string;
  where: string;
}) {
  return (
    <figure className="border-l-2 border-signal/80 pl-4">
      <blockquote className="font-display text-[0.95rem] font-semibold leading-snug tracking-[-0.03em] text-white sm:text-[1.05rem]">
        “{quote}”
      </blockquote>
      <figcaption className="type-nav mt-2 text-xs text-white/55">
        <span className="text-white/80">{who}</span>
        <span className="mx-2 text-white/25">·</span>
        {where}
      </figcaption>
    </figure>
  );
}

export function HeroRightStage() {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const active = slides[index];

  return (
    <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0 lg:max-w-lg">
      <div className="relative min-h-[22rem] sm:min-h-[24rem] lg:min-h-[26rem]">
        {/* Slide A: product + testimonial */}
        <div
          className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out ${
            index === 0
              ? "z-10 translate-y-0 opacity-100"
              : "z-0 translate-y-3 opacity-0 pointer-events-none"
          }`}
          aria-hidden={index !== 0}
        >
          <ProductMock />
          <div className="mt-5 sm:mt-6">
            <Testimonial
              quote={slides[0].quote}
              who={slides[0].who}
              where={slides[0].where}
            />
          </div>
        </div>

        {/* Slide B: wheel + testimonial */}
        <div
          className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-out ${
            index === 1
              ? "z-10 translate-y-0 opacity-100"
              : "z-0 -translate-y-3 opacity-0 pointer-events-none"
          }`}
          aria-hidden={index !== 1}
        >
          <div className="flex justify-center">
            <HeroNetwork className="h-auto w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-[26rem]" />
          </div>
          <div className="mt-4 sm:mt-5">
            <Testimonial
              quote={slides[1].quote}
              who={slides[1].who}
              where={slides[1].where}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2" aria-label="Hero visuals">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Show ${slide.id === "product" ? "product" : "connections"}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-6 bg-signal" : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {active.who}: {active.quote}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import {
  AutomationVisual,
  ConnectedVisual,
  OwnSoftwareVisual,
  ReportingVisual,
} from "./DeliverableVisuals";

const items = [
  {
    title: "Software you own",
    body: "Not another SaaS seat. Dedicated engineering around your uniqueness. Unlimited features for your process — improve it when the field changes.",
    Visual: OwnSoftwareVisual,
  },
  {
    title: "Reporting built for how you run",
    body: "Margin, inventory, gallons, exceptions, terminal and cardlock views — reports your ops team can trust, not another vendor dashboard you ignore.",
    Visual: ReportingVisual,
  },
  {
    title: "AI automations across departments",
    body: "Hand-offs between dispatch, pricing, accounting, and tank monitoring get automated. Less spreadsheet chasing. Fewer missed exceptions.",
    Visual: AutomationVisual,
  },
  {
    title: "Your systems connected into one process",
    body: "ERP, tank monitoring, telematics, dispatch, pricing, terminal feeds, HRIS, cardlock, and commercial networks — wired to your workflow, not a one-size template.",
    Visual: ConnectedVisual,
  },
];

export function Deliverables() {
  const trackRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const active = items[index] ?? items[0];
  const Visual = active.Visual;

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
      const next = Math.min(
        items.length - 1,
        Math.max(0, Math.floor(progress * items.length)),
      );
      const pinned = progress >= 0.98 ? items.length - 1 : next;
      setIndex((current) => (current === pinned ? current : pinned));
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

  return (
    <section ref={trackRef} id="what-you-get" className="relative bg-paper">
      {/* Mobile / tablet: stacked points with graphics */}
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:hidden">
        <p className="type-eyebrow text-teal">If you landed here from our team</p>
        <h2 className="type-display mt-4 max-w-3xl text-ink">
          Here is what you are getting.
        </h2>
        <p className="type-lede mt-4 max-w-2xl text-muted">
          KarmaOps partners with fuel distributors and marketers who already know their
          process is different. We build the layer that generic platforms leave out.
        </p>

        <div className="mt-12 space-y-12">
          {items.map((item, i) => {
            const StepVisual = item.Visual;
            return (
              <div key={item.title} className="grid gap-5">
                <div>
                  <p className="type-mono-label text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="type-title mt-2 text-ink">{item.title}</h3>
                  <p className="type-body mt-3 text-muted">{item.body}</p>
                </div>
                <div className="rounded-xl border border-ink/10 bg-[#e8eef4] p-4">
                  <StepVisual />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop: scroll-driven sticky steps */}
      <div className="hidden lg:block lg:h-[340vh]">
        <div className="sticky top-[3.75rem] flex h-[calc(100svh-3.75rem)] min-h-[580px] items-center">
          <div className="mx-auto w-full max-w-6xl px-8 py-10">
            <p className="type-eyebrow text-teal">If you landed here from our team</p>
            <h2 className="type-display mt-4 max-w-3xl text-ink">
              Here is what you are getting.
            </h2>
            <p className="type-lede mt-4 max-w-2xl text-muted">
              KarmaOps partners with fuel distributors and marketers who already know
              their process is different. We build the layer that generic platforms leave
              out.
            </p>

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <ol className="space-y-3">
                  {items.map((item, i) => {
                    const isActive = i === index;
                    return (
                      <li key={item.title}>
                        <button
                          type="button"
                          onClick={() => setIndex(i)}
                          className={`w-full rounded-md border px-4 py-3 text-left transition-colors ${
                            isActive
                              ? "border-signal/50 bg-ink text-white"
                              : "border-ink/10 text-ink/55 hover:border-ink/25 hover:text-ink"
                          }`}
                        >
                          <span
                            className={`type-mono-label ${
                              isActive ? "text-signal" : "text-ink/35"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="mt-1 block font-display text-lg font-semibold tracking-[-0.02em]">
                            {item.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div
                  key={active.title}
                  className="animate-rise mt-8 border-l-2 border-signal pl-4"
                >
                  <h3 className="type-title text-ink">{active.title}</h3>
                  <p className="type-body mt-3 text-muted">{active.body}</p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-ink/10 bg-[#e8eef4] p-6">
                  <div key={active.title} className="animate-rise">
                    <Visual />
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  {items.map((item, i) => (
                    <span
                      key={item.title}
                      className={`h-1.5 rounded-full transition-all ${
                        i === index ? "w-6 bg-signal" : "w-1.5 bg-ink/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

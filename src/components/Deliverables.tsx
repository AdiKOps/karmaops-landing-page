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
    pitch:
      "Stop renting a compromise. Get systems shaped to your yards, your contracts, your exceptions.",
    body: "Generic fuel platforms force your team into someone else’s workflow. KarmaOps builds around how you already win — then you own the code, the roadmap, and the upside. When the field changes, you don’t wait on a vendor queue. You ship the next feature with a dedicated engineering team that already knows your operation.",
    Visual: OwnSoftwareVisual,
  },
  {
    title: "Reporting built for how you run",
    pitch:
      "The numbers your Monday meeting actually needs — not another dashboard nobody opens.",
    body: "Gallons, margin, inventory, terminal tickets, cardlock exceptions — surfaced the way your controllers and dispatch leads already think. If a report doesn’t drive a decision on the yard, we don’t build it. If it does, it lands in front of the right people without another export marathon.",
    Visual: ReportingVisual,
  },
  {
    title: "AI automations across departments",
    pitch:
      "Move work between dispatch, pricing, accounting, and tanks without the copy-paste tax.",
    body: "The expensive part of fuel distribution isn’t one system — it’s the hand-offs. We automate the repetitive glue: mismatched loads, late exceptions, pricing updates, reconciliation chases. Your people stay on the calls and decisions that need judgment. The busywork runs in the background.",
    Visual: AutomationVisual,
  },
  {
    title: "Your systems connected into one process",
    pitch:
      "Keep the stack you already pay for. Make it behave like one operation.",
    body: "ERP, tank monitoring, telematics, dispatch, pricing feeds, terminal data, HRIS, cardlock, commercial networks — connected to your process, not replaced overnight. One picture of the business. Fewer tabs. Fewer “which spreadsheet is truth?” conversations. That’s the layer distributors feel in the first 90 days.",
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
      {/* Mobile / tablet */}
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:hidden">
        <p className="type-eyebrow text-teal">If you landed here from our team</p>
        <h2 className="type-display mt-4 max-w-3xl text-ink">
          Here is what you are getting.
        </h2>
        <p className="type-lede mt-4 max-w-2xl text-muted">
          You already run a unique process. Here is exactly what KarmaOps puts in your
          hands — and why distributors stay.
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
                  <p className="mt-2 text-base font-medium leading-snug text-ink/80">
                    {item.pitch}
                  </p>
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

      {/* Desktop: scroll-driven sticky */}
      <div className="hidden lg:block lg:h-[360vh]">
        <div className="sticky top-[3.75rem] flex h-[calc(100svh-3.75rem)] min-h-[640px] items-start overflow-y-auto">
          <div className="mx-auto flex w-full max-w-6xl flex-col justify-start px-8 pb-12 pt-14">
            <p className="type-eyebrow text-teal">If you landed here from our team</p>
            <h2 className="type-display mt-3 max-w-3xl pt-1 text-ink">
              Here is what you are getting.
            </h2>
            <p className="type-lede mt-4 max-w-2xl text-muted">
              You already run a unique process. Here is exactly what KarmaOps puts in
              your hands — and why distributors stay.
            </p>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 xl:gap-12">
              <div className="lg:col-span-5">
                <ol className="space-y-3">
                  {items.map((item, i) => {
                    const isActive = i === index;
                    return (
                      <li key={item.title}>
                        <button
                          type="button"
                          onClick={() => setIndex(i)}
                          className={`w-full rounded-lg border px-4 py-3.5 text-left transition-colors ${
                            isActive
                              ? "border-signal bg-ink shadow-sm"
                              : "border-ink/15 bg-white text-ink hover:border-ink/30"
                          }`}
                        >
                          <span
                            className={`type-mono-label ${
                              isActive ? "text-signal" : "text-signal-deep"
                            }`}
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`mt-1 block font-display text-lg font-semibold tracking-[-0.02em] ${
                              isActive ? "text-white" : "text-ink"
                            }`}
                          >
                            {item.title}
                          </span>
                          <span
                            className={`mt-1.5 block text-sm leading-snug ${
                              isActive ? "text-white/75" : "text-muted"
                            }`}
                          >
                            {item.pitch}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border border-ink/10 bg-[#e8eef4] p-6 xl:p-8">
                  <div key={`visual-${active.title}`} className="animate-rise">
                    <Visual />
                  </div>
                </div>

                <div
                  key={`copy-${active.title}`}
                  className="animate-rise mt-6 rounded-xl border border-ink/10 bg-white p-5 xl:p-6"
                >
                  <h3 className="type-title text-ink">{active.title}</h3>
                  <p className="mt-2 text-base font-medium leading-snug text-ink/85">
                    {active.pitch}
                  </p>
                  <p className="type-body mt-3 text-muted">{active.body}</p>
                </div>

                <div className="mt-5 flex gap-2">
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

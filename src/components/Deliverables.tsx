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
    caption: "Built for you · Owned by you",
    Visual: OwnSoftwareVisual,
  },
  {
    title: "Reporting built for how you run",
    pitch:
      "The numbers your Monday meeting actually needs — not another dashboard nobody opens.",
    body: "Gallons, margin, inventory, terminal tickets, cardlock exceptions — surfaced the way your controllers and dispatch leads already think. If a report doesn’t drive a decision on the yard, we don’t build it. If it does, it lands in front of the right people without another export marathon.",
    caption: "Gallons · margin · exceptions",
    Visual: ReportingVisual,
  },
  {
    title: "AI automations across departments",
    pitch:
      "Move work between dispatch, pricing, accounting, and tanks without the copy-paste tax.",
    body: "The expensive part of fuel distribution isn’t one system — it’s the hand-offs. We automate the repetitive glue: mismatched loads, late exceptions, pricing updates, reconciliation chases. Your people stay on the calls and decisions that need judgment. The busywork runs in the background.",
    caption: "Multi-department hand-offs",
    Visual: AutomationVisual,
  },
  {
    title: "Your systems connected into one process",
    pitch:
      "Keep the stack you already pay for. Make it behave like one operation.",
    body: "ERP, tank monitoring, telematics, dispatch, pricing feeds, terminal data, HRIS, cardlock, commercial networks — connected to your process, not replaced overnight. One picture of the business. Fewer tabs. Fewer “which spreadsheet is truth?” conversations. That’s the layer distributors feel in the first 90 days.",
    caption: "One process across your stack",
    Visual: ConnectedVisual,
  },
];

function lineStyle(local: number, start: number, end: number) {
  const t = Math.min(1, Math.max(0, (local - start) / (end - start)));
  const eased = 1 - Math.pow(1 - t, 2);
  return {
    opacity: eased,
    transform: `translateY(${(1 - eased) * 28}px)`,
  };
}

export function Deliverables() {
  const trackRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [local, setLocal] = useState(0.2);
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
      const scaled = progress * items.length;
      const next = Math.min(items.length - 1, Math.max(0, Math.floor(scaled)));
      const within = Math.min(1, Math.max(0, scaled - next));
      const pinned = progress >= 0.985 ? items.length - 1 : next;
      const localProgress = progress >= 0.985 ? 1 : within;

      setIndex((current) => (current === pinned ? current : pinned));
      setLocal(localProgress);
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
      {/* Mobile / tablet: stacked */}
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:hidden">
        <p className="type-eyebrow text-teal">If you landed here from our team</p>
        <h2 className="type-display mt-4 max-w-3xl text-ink">
          Here is what you are getting.
        </h2>
        <p className="type-lede mt-4 max-w-2xl text-muted">
          You already run a unique process. Here is exactly what KarmaOps puts in your
          hands — and why distributors stay.
        </p>

        <div className="mt-12 space-y-14">
          {items.map((item, i) => {
            const StepVisual = item.Visual;
            return (
              <div key={item.title} className="grid gap-5">
                <div>
                  <p className="type-mono-label text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="type-title mt-2 text-ink">{item.title}</h3>
                  <p className="mt-2 text-base font-medium leading-snug text-ink/85">
                    {item.pitch}
                  </p>
                  <p className="type-body mt-3 text-muted">{item.body}</p>
                </div>
                <div className="rounded-xl border border-ink/10 bg-[#e8eef4] p-4 pb-5">
                  <StepVisual />
                  <p className="mt-3 text-center text-sm text-muted">{item.caption}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Desktop: sticky + teleprompter text */}
      <div className="hidden lg:block lg:h-[380vh]">
        <div className="sticky top-[3.75rem] h-[calc(100svh-3.75rem)] min-h-[640px]">
          <div className="mx-auto flex h-full w-full max-w-6xl flex-col px-8 pb-8 pt-12">
            <header className="shrink-0">
              <p className="type-eyebrow text-teal">If you landed here from our team</p>
              <h2 className="type-display mt-3 max-w-3xl text-ink">
                Here is what you are getting.
              </h2>
              <p className="type-lede mt-3 max-w-2xl text-muted">
                You already run a unique process. Here is exactly what KarmaOps puts in
                your hands — and why distributors stay.
              </p>
            </header>

            <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 items-stretch gap-10 xl:gap-14">
              <div className="col-span-5 flex min-h-0 flex-col">
                <nav className="flex shrink-0 gap-2" aria-label="What you get">
                  {items.map((item, i) => {
                    const isActive = i === index;
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => {
                          setIndex(i);
                          setLocal(1);
                        }}
                        aria-current={isActive}
                        className={`type-mono-label rounded-md px-3 py-2 transition-colors ${
                          isActive
                            ? "bg-ink text-signal"
                            : "bg-white text-ink/60 ring-1 ring-ink/15 hover:text-ink"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </button>
                    );
                  })}
                </nav>

                <div className="teleprompter mt-6 flex min-h-0 flex-1 flex-col overflow-hidden">
                  <p
                    className="type-mono-label text-signal will-change-transform"
                    style={lineStyle(local, 0, 0.18)}
                  >
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(items.length).padStart(2, "0")}
                  </p>
                  <h3
                    className="mt-3 font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] text-ink will-change-transform xl:text-[2rem]"
                    style={lineStyle(local, 0.05, 0.28)}
                  >
                    {active.title}
                  </h3>
                  <p
                    className="mt-4 text-lg font-medium leading-snug text-ink will-change-transform"
                    style={lineStyle(local, 0.18, 0.42)}
                  >
                    {active.pitch}
                  </p>
                  <p
                    className="type-body mt-4 max-w-md text-muted will-change-transform"
                    style={lineStyle(local, 0.32, 0.62)}
                  >
                    {active.body}
                  </p>

                  <div className="mt-auto flex gap-2 pt-8">
                    {items.map((item, i) => (
                      <span
                        key={item.title}
                        className={`h-1 rounded-full transition-all ${
                          i === index ? "w-8 bg-signal" : "w-2 bg-ink/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-7 flex min-h-0 flex-col">
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-ink/10 bg-[#e8eef4]">
                  <div className="flex min-h-0 flex-1 items-center justify-center p-6 xl:p-8">
                    <div
                      className="w-full max-w-xl will-change-transform"
                      style={lineStyle(Math.max(local, 0.15), 0.08, 0.35)}
                    >
                      <Visual />
                    </div>
                  </div>
                  <p className="shrink-0 border-t border-ink/10 px-6 py-3 text-sm text-muted">
                    {active.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section CTA — sits after the scroll story, before the next band */}
      <div className="border-t border-ink/10 bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-8 md:py-14">
          <div className="max-w-xl">
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
              See what this looks like on your operation.
            </h3>
            <p className="mt-2 text-muted">
              Bring the systems you already use. We’ll show reporting, automation, and
              software ownership in concrete terms.
            </p>
          </div>
          <a
            href="#contact"
            className="type-button shrink-0 rounded-md bg-signal px-5 py-3 text-ink transition-colors hover:bg-signal-deep"
          >
            Continue the conversation
          </a>
        </div>
      </div>
    </section>
  );
}

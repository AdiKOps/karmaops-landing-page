/** Fuel-corridor backdrop: sheared bay lanes + depot contour arcs — not a stock grid/glow. */
export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="hero-bay absolute inset-0" />
      <div className="hero-lanes absolute inset-0" />
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-40 720C180 640 320 780 520 700C720 620 820 520 1040 560C1260 600 1380 480 1520 500"
          stroke="rgba(245,166,35,0.22)"
          strokeWidth="1.25"
        />
        <path
          d="M-60 640C140 560 300 700 500 620C700 540 860 460 1060 500C1260 540 1400 420 1540 440"
          stroke="rgba(91,141,239,0.2)"
          strokeWidth="1"
        />
        <path
          d="M-20 800C200 740 360 860 560 790C760 720 900 640 1100 680C1300 720 1420 620 1560 640"
          stroke="rgba(47,158,154,0.18)"
          strokeWidth="1"
        />
        <path
          d="M880 -40C920 120 860 260 940 400C1020 540 980 680 1060 820C1100 900 1180 960 1280 1040"
          stroke="rgba(215,222,232,0.08)"
          strokeWidth="40"
        />
        <path
          d="M1020 -60C1060 100 1000 240 1080 380C1160 520 1120 660 1200 800"
          stroke="rgba(245,166,35,0.06)"
          strokeWidth="24"
        />
      </svg>
      <div className="hero-grain absolute inset-0 opacity-[0.45] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#081018] to-transparent" />
    </div>
  );
}

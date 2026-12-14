/** Right-side graphics for each deliverable step */

export function OwnSoftwareVisual() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" fill="none" aria-hidden>
      <rect x="48" y="36" width="260" height="200" rx="14" fill="#0c1520" stroke="#243447" strokeWidth="2" />
      <rect x="64" y="56" width="120" height="10" rx="3" fill="#F5A623" />
      <rect x="64" y="80" width="180" height="8" rx="2" fill="rgba(215,222,232,0.25)" />
      <rect x="64" y="98" width="150" height="8" rx="2" fill="rgba(215,222,232,0.18)" />
      <rect x="64" y="130" width="88" height="64" rx="8" fill="rgba(91,141,239,0.2)" stroke="#5B8DEF" />
      <rect x="164" y="130" width="88" height="64" rx="8" fill="rgba(47,158,154,0.2)" stroke="#2f9e9a" />
      <path
        d="M300 88c40 12 62 48 54 92"
        stroke="#F5A623"
        strokeWidth="2"
        strokeDasharray="4 6"
      />
      <circle cx="354" cy="186" r="28" fill="#152433" stroke="#F5A623" strokeWidth="2" />
      <path d="M343 186h22M354 175v22" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" />
      <text x="48" y="270" fill="#5a6b7d" fontSize="14" fontFamily="var(--font-plex), sans-serif">
        Built for you · Owned by you
      </text>
    </svg>
  );
}

export function ReportingVisual() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" fill="none" aria-hidden>
      <rect x="40" y="40" width="340" height="220" rx="14" fill="#0c1520" stroke="#243447" strokeWidth="2" />
      <text x="60" y="72" fill="#d7dee8" fontSize="13" fontFamily="var(--font-sora), sans-serif" fontWeight="600">
        Ops report
      </text>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const h = [48, 78, 62, 96, 70, 110, 84, 102][i];
        return (
          <rect
            key={i}
            x={60 + i * 36}
            y={220 - h}
            width="22"
            height={h}
            rx="4"
            fill={i % 2 === 0 ? "#F5A623" : "#5B8DEF"}
            opacity={0.85}
          />
        );
      })}
      <text x="60" y="290" fill="#5a6b7d" fontSize="14" fontFamily="var(--font-plex), sans-serif">
        Gallons · margin · exceptions
      </text>
    </svg>
  );
}

export function AutomationVisual() {
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" fill="none" aria-hidden>
      <circle cx="90" cy="110" r="36" fill="rgba(91,141,239,0.15)" stroke="#5B8DEF" strokeWidth="2" />
      <circle cx="210" cy="90" r="36" fill="rgba(245,166,35,0.15)" stroke="#F5A623" strokeWidth="2" />
      <circle cx="320" cy="130" r="36" fill="rgba(47,158,154,0.15)" stroke="#2f9e9a" strokeWidth="2" />
      <circle cx="160" cy="210" r="36" fill="rgba(215,222,232,0.08)" stroke="#d7dee8" strokeWidth="2" />
      <circle cx="280" cy="230" r="36" fill="rgba(91,141,239,0.12)" stroke="#5B8DEF" strokeWidth="2" />
      <path
        d="M120 125C150 150 160 150 180 120M235 115C265 140 285 140 300 145M185 195C210 170 240 180 255 210"
        stroke="#F5A623"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="210" cy="160" r="10" fill="#F5A623" />
      <text x="74" y="115" fill="#d7dee8" fontSize="11" fontFamily="var(--font-plex), sans-serif">
        Dispatch
      </text>
      <text x="190" y="95" fill="#0c1520" fontSize="11" fontFamily="var(--font-plex), sans-serif" fontWeight="600">
        Agent
      </text>
      <text x="298" y="135" fill="#d7dee8" fontSize="11" fontFamily="var(--font-plex), sans-serif">
        Accounting
      </text>
      <text x="60" y="290" fill="#5a6b7d" fontSize="14" fontFamily="var(--font-plex), sans-serif">
        Multi-department hand-offs
      </text>
    </svg>
  );
}

export function ConnectedVisual() {
  const hubs = [
    { x: 210, y: 150 },
  ];
  const nodes = [
    { x: 80, y: 70, label: "ERP" },
    { x: 210, y: 48, label: "Tank" },
    { x: 340, y: 80, label: "Dispatch" },
    { x: 360, y: 180, label: "Pricing" },
    { x: 300, y: 260, label: "Cardlock" },
    { x: 120, y: 250, label: "HRIS" },
    { x: 60, y: 160, label: "Terminal" },
  ];
  return (
    <svg viewBox="0 0 420 320" className="h-auto w-full" fill="none" aria-hidden>
      {nodes.map((n) => (
        <line
          key={n.label}
          x1={hubs[0].x}
          y1={hubs[0].y}
          x2={n.x}
          y2={n.y}
          stroke="rgba(245,166,35,0.45)"
          strokeWidth="1.5"
        />
      ))}
      <circle cx={hubs[0].x} cy={hubs[0].y} r="18" fill="#0c1520" stroke="#F5A623" strokeWidth="2" />
      <circle cx={hubs[0].x} cy={hubs[0].y} r="6" fill="#F5A623" />
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="14" fill="#152433" stroke="#2f9e9a" strokeWidth="1.5" />
          <text
            x={n.x}
            y={n.y - 20}
            textAnchor="middle"
            fill="#5a6b7d"
            fontSize="11"
            fontFamily="var(--font-plex), sans-serif"
          >
            {n.label}
          </text>
        </g>
      ))}
      <text x="40" y="306" fill="#5a6b7d" fontSize="14" fontFamily="var(--font-plex), sans-serif">
        One process across your stack
      </text>
    </svg>
  );
}

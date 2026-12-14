/** Right-side graphics for each deliverable step — captions render in HTML, not SVG */

export function OwnSoftwareVisual() {
  return (
    <svg viewBox="0 0 420 280" className="h-auto w-full" fill="none" aria-hidden>
      <rect x="48" y="28" width="260" height="200" rx="14" fill="#0c1520" stroke="#243447" strokeWidth="2" />
      <rect x="64" y="48" width="120" height="10" rx="3" fill="#F5A623" />
      <rect x="64" y="72" width="180" height="8" rx="2" fill="rgba(215,222,232,0.25)" />
      <rect x="64" y="90" width="150" height="8" rx="2" fill="rgba(215,222,232,0.18)" />
      <rect x="64" y="122" width="88" height="64" rx="8" fill="rgba(91,141,239,0.2)" stroke="#5B8DEF" />
      <rect x="164" y="122" width="88" height="64" rx="8" fill="rgba(47,158,154,0.2)" stroke="#2f9e9a" />
      <path
        d="M300 80c40 12 62 48 54 92"
        stroke="#F5A623"
        strokeWidth="2"
        strokeDasharray="4 6"
      />
      <circle cx="354" cy="178" r="28" fill="#152433" stroke="#F5A623" strokeWidth="2" />
      <path d="M343 178h22M354 167v22" stroke="#F5A623" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function ReportingVisual() {
  return (
    <svg viewBox="0 0 420 280" className="h-auto w-full" fill="none" aria-hidden>
      <rect x="40" y="24" width="340" height="220" rx="14" fill="#0c1520" stroke="#243447" strokeWidth="2" />
      <text x="60" y="56" fill="#d7dee8" fontSize="13" fontFamily="var(--font-sora), sans-serif" fontWeight="600">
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
    </svg>
  );
}

export function AutomationVisual() {
  return (
    <svg viewBox="0 0 420 280" className="h-auto w-full" fill="none" aria-hidden>
      <circle cx="90" cy="100" r="36" fill="rgba(91,141,239,0.15)" stroke="#5B8DEF" strokeWidth="2" />
      <circle cx="210" cy="80" r="36" fill="rgba(245,166,35,0.15)" stroke="#F5A623" strokeWidth="2" />
      <circle cx="320" cy="120" r="36" fill="rgba(47,158,154,0.15)" stroke="#2f9e9a" strokeWidth="2" />
      <circle cx="160" cy="200" r="36" fill="rgba(215,222,232,0.08)" stroke="#d7dee8" strokeWidth="2" />
      <circle cx="280" cy="220" r="36" fill="rgba(91,141,239,0.12)" stroke="#5B8DEF" strokeWidth="2" />
      <path
        d="M120 115C150 140 160 140 180 110M235 105C265 130 285 130 300 135M185 185C210 160 240 170 255 200"
        stroke="#F5A623"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="210" cy="150" r="10" fill="#F5A623" />
      <text x="74" y="105" fill="#d7dee8" fontSize="11" fontFamily="var(--font-plex), sans-serif">
        Dispatch
      </text>
      <text x="190" y="85" fill="#0c1520" fontSize="11" fontFamily="var(--font-plex), sans-serif" fontWeight="600">
        Agent
      </text>
      <text x="298" y="125" fill="#d7dee8" fontSize="11" fontFamily="var(--font-plex), sans-serif">
        Accounting
      </text>
    </svg>
  );
}

export function ConnectedVisual() {
  const hub = { x: 210, y: 140 };
  const nodes = [
    { x: 90, y: 72, label: "ERP" },
    { x: 210, y: 52, label: "Tank" },
    { x: 330, y: 78, label: "Dispatch" },
    { x: 350, y: 160, label: "Pricing" },
    { x: 290, y: 230, label: "Cardlock" },
    { x: 130, y: 230, label: "HRIS" },
    { x: 70, y: 150, label: "Terminal" },
  ];
  return (
    <svg viewBox="0 0 420 280" className="h-auto w-full" fill="none" aria-hidden>
      {nodes.map((n) => (
        <line
          key={n.label}
          x1={hub.x}
          y1={hub.y}
          x2={n.x}
          y2={n.y}
          stroke="rgba(245,166,35,0.45)"
          strokeWidth="1.5"
        />
      ))}
      <circle cx={hub.x} cy={hub.y} r="18" fill="#0c1520" stroke="#F5A623" strokeWidth="2" />
      <circle cx={hub.x} cy={hub.y} r="6" fill="#F5A623" />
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
    </svg>
  );
}

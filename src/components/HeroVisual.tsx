const nodes = [
  { x: 80, y: 22, label: "ERP", delay: "0s" },
  { x: 92, y: 42, label: "Tank", delay: "0.4s" },
  { x: 86, y: 68, label: "Dispatch", delay: "0.8s" },
  { x: 62, y: 88, label: "Telematics", delay: "1.2s" },
  { x: 28, y: 78, label: "Cardlock", delay: "0.6s" },
  { x: 18, y: 48, label: "Pricing", delay: "1s" },
  { x: 36, y: 18, label: "HRIS", delay: "0.2s" },
];

export function HeroVisual() {
  return (
    <div className="animate-drift pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute -right-[6%] top-[12%] h-[82%] w-[78%] max-w-none opacity-90 md:right-0 md:w-[55%]"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="animate-draw"
          d="M50 48 L80 22 M50 48 L92 42 M50 48 L86 68 M50 48 L62 88 M50 48 L28 78 M50 48 L18 48 M50 48 L36 18"
          stroke="rgba(215,222,232,0.32)"
          strokeWidth="0.35"
        />
        <circle
          cx="50"
          cy="48"
          r="6.5"
          fill="rgba(240,162,2,0.15)"
          stroke="#f0a202"
          strokeWidth="0.5"
        />
        <circle cx="50" cy="48" r="2" fill="#f0a202" />
        {nodes.map((node) => (
          <g key={node.label}>
            <circle
              className="animate-node"
              style={{ animationDelay: node.delay }}
              cx={node.x}
              cy={node.y}
              r="2.2"
              fill="rgba(47,158,154,0.25)"
              stroke="#2f9e9a"
              strokeWidth="0.4"
            />
            <text
              x={node.x}
              y={node.y - 3.8}
              textAnchor="middle"
              fill="rgba(236,242,248,0.92)"
              fontSize="2.5"
              fontFamily="var(--font-plex), sans-serif"
              fontWeight="500"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

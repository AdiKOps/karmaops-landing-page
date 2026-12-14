const nodes = [
  { x: 78, y: 28, label: "ERP", delay: "0s" },
  { x: 88, y: 48, label: "Tank", delay: "0.4s" },
  { x: 82, y: 72, label: "Dispatch", delay: "0.8s" },
  { x: 58, y: 82, label: "Telematics", delay: "1.2s" },
  { x: 38, y: 68, label: "Cardlock", delay: "0.6s" },
  { x: 32, y: 42, label: "Pricing", delay: "1s" },
  { x: 48, y: 22, label: "HRIS", delay: "0.2s" },
];

export function HeroVisual() {
  return (
    <div className="animate-drift pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute -right-[8%] top-[8%] h-[90%] w-[80%] max-w-none opacity-90 md:right-0 md:w-[58%]"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="animate-draw"
          d="M50 50 L78 28 M50 50 L88 48 M50 50 L82 72 M50 50 L58 82 M50 50 L38 68 M50 50 L32 42 M50 50 L48 22"
          stroke="rgba(215,222,232,0.35)"
          strokeWidth="0.35"
        />
        <circle cx="50" cy="50" r="7" fill="rgba(240,162,2,0.15)" stroke="#f0a202" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="2.2" fill="#f0a202" />
        <text
          x="50"
          y="62"
          textAnchor="middle"
          fill="#d7dee8"
          fontSize="3.2"
          fontFamily="var(--font-syne), sans-serif"
          fontWeight="600"
        >
          KarmaOps
        </text>
        {nodes.map((node) => (
          <g key={node.label}>
            <circle
              className="animate-node"
              style={{ animationDelay: node.delay }}
              cx={node.x}
              cy={node.y}
              r="2.4"
              fill="rgba(47,158,154,0.25)"
              stroke="#2f9e9a"
              strokeWidth="0.4"
            />
            <text
              x={node.x}
              y={node.y - 4}
              textAnchor="middle"
              fill="rgba(215,222,232,0.85)"
              fontSize="2.6"
              fontFamily="var(--font-source), sans-serif"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

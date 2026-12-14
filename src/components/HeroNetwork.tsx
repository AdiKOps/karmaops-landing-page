const CX = 160;
const CY = 150;
const R = 108;

const nodes = [
  { label: "ERP", angle: -72 },
  { label: "Tank", angle: -28 },
  { label: "Dispatch", angle: 18 },
  { label: "Telematics", angle: 64 },
  { label: "Cardlock", angle: 118 },
  { label: "Pricing", angle: 168 },
  { label: "HRIS", angle: -128 },
  { label: "Terminal", angle: -98 },
].map((n) => {
  const rad = (n.angle * Math.PI) / 180;
  return {
    ...n,
    x: CX + Math.cos(rad) * R,
    y: CY + Math.sin(rad) * R,
    right: Math.cos(rad) >= 0,
  };
});

function spokePath(x: number, y: number) {
  const mx = (CX + x) / 2;
  const my = (CY + y) / 2;
  const dx = x - CX;
  const dy = y - CY;
  const nx = -dy * 0.08;
  const ny = dx * 0.08;
  return `M ${CX} ${CY} Q ${mx + nx} ${my + ny} ${x} ${y}`;
}

export function HeroNetwork({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="spokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(245,166,35,0.55)" />
          <stop offset="100%" stopColor="rgba(91,141,239,0.35)" />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={R + 18} stroke="rgba(215,222,232,0.06)" strokeWidth="1" />
      <circle
        cx={CX}
        cy={CY}
        r={R}
        stroke="rgba(215,222,232,0.12)"
        strokeWidth="1"
        strokeDasharray="2 6"
      />
      <circle cx={CX} cy={CY} r={42} stroke="rgba(245,166,35,0.18)" strokeWidth="1" />

      {nodes.map((node) => (
        <g key={`spoke-${node.label}`}>
          <path
            d={spokePath(node.x, node.y)}
            stroke="url(#spokeGrad)"
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle r="2.2" fill="#F5A623" opacity="0.9">
            <animateMotion
              dur={`${3.6 + Math.abs(node.angle % 11) * 0.12}s`}
              repeatCount="indefinite"
              path={spokePath(node.x, node.y)}
            />
          </circle>
        </g>
      ))}

      <circle cx={CX} cy={CY} r="14" fill="rgba(12,21,32,0.95)" stroke="#F5A623" strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r="4.5" fill="#F5A623" />

      {nodes.map((node) => {
        const labelX = node.right ? 14 : -62;
        const textX = node.right ? 38 : -38;
        return (
          <g key={`node-${node.label}`} transform={`translate(${node.x} ${node.y})`}>
            <circle r="5.5" fill="#0c1520" stroke="#2f9e9a" strokeWidth="1.25" />
            <circle r="2" fill="#2f9e9a" opacity="0.9" />
            <rect
              x={labelX}
              y="-9"
              width="48"
              height="18"
              rx="3"
              fill="rgba(8,16,24,0.9)"
              stroke="rgba(215,222,232,0.14)"
            />
            <text
              x={textX}
              y="3.5"
              textAnchor="middle"
              fill="rgba(236,242,248,0.92)"
              fontSize="8.5"
              fontFamily="var(--font-plex), sans-serif"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

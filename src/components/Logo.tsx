type LogoProps = {
  className?: string;
  /** Larger wordmark for hero */
  size?: "nav" | "hero" | "footer";
};

const sizes = {
  nav: "h-7 w-auto md:h-8",
  hero: "h-12 w-auto sm:h-14 md:h-16 lg:h-20",
  footer: "h-6 w-auto",
};

export function Logo({ className = "", size = "nav" }: LogoProps) {
  return (
    <svg
      className={`${sizes[size]} ${className}`}
      viewBox="0 0 520 96"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KarmaOps"
    >
      <title>KarmaOps</title>
      <text
        x="0"
        y="72"
        className="font-display"
        style={{
          fontFamily: "var(--font-syne), Arial Black, Helvetica Neue, Arial, sans-serif",
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        <tspan fill="#0B3D91">Karma</tspan>
        <tspan fill="#F5A623">Ops</tspan>
      </text>
    </svg>
  );
}

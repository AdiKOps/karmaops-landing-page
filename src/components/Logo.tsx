type LogoProps = {
  className?: string;
  size?: "nav" | "hero" | "footer";
  /** Dark surfaces need a brighter Karma blue for contrast */
  tone?: "onDark" | "onLight";
};

const sizes = {
  nav: "text-[1.35rem] md:text-[1.5rem] leading-none",
  hero: "text-[2.1rem] sm:text-[2.65rem] md:text-[3.15rem] lg:text-[3.5rem] leading-none",
  footer: "text-[1.15rem] leading-none",
};

export function Logo({
  className = "",
  size = "nav",
  tone = "onDark",
}: LogoProps) {
  const karma = tone === "onDark" ? "#5B8DEF" : "#0B3D91";
  const ops = "#F5A623";

  return (
    <span
      className={`font-display inline-flex items-baseline font-bold tracking-[-0.04em] ${sizes[size]} ${className}`}
      aria-label="KarmaOps"
    >
      <span style={{ color: karma }}>Karma</span>
      <span style={{ color: ops }}>Ops</span>
    </span>
  );
}

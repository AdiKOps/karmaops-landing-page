import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 md:px-8">
        <a href="#top" className="inline-flex items-center" aria-label="KarmaOps home">
          <Logo size="nav" />
        </a>
        <nav className="hidden items-center gap-8 text-sm text-mist/90 md:flex">
          <a href="#what-you-get" className="transition-colors hover:text-white">
            What you get
          </a>
          <a href="#backhaul" className="transition-colors hover:text-white">
            Backhaul AI
          </a>
          <a href="#how" className="transition-colors hover:text-white">
            How it works
          </a>
          <a href="#stack" className="transition-colors hover:text-white">
            Your stack
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-md bg-signal px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-signal-deep"
        >
          Continue
        </a>
      </div>
    </header>
  );
}

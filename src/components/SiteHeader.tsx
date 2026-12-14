import { Logo } from "./Logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a121c]/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6 md:px-8">
        <a href="#top" className="inline-flex shrink-0 items-center" aria-label="KarmaOps home">
          <Logo size="nav" tone="onDark" />
        </a>
        <nav className="type-nav hidden items-center gap-7 text-white/85 md:flex">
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
          className="type-button shrink-0 rounded-md bg-signal px-4 py-2.5 text-ink transition-colors hover:bg-signal-deep sm:px-5"
        >
          <span className="sm:hidden">Continue</span>
          <span className="hidden sm:inline">Continue the conversation</span>
        </a>
      </div>
    </header>
  );
}

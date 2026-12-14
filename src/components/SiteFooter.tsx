import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-8 text-mist/60 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <Logo size="footer" tone="onDark" />
          <p className="type-eyebrow text-mist/45">KarmaOps since 2023</p>
        </div>
        <p className="type-nav text-mist/55">
          © {new Date().getFullYear()} KarmaOps. Operations-first custom software.
        </p>
      </div>
    </footer>
  );
}

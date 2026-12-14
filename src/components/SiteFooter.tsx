export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-8 text-mist/60 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display font-semibold text-mist/80">
          KarmaOps
        </p>
        <p>© {new Date().getFullYear()} KarmaOps. Operations-first custom software.</p>
      </div>
    </footer>
  );
}

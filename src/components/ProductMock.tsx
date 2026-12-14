/** Custom fuel-ops console inside a restrained device frame — not a stock MacBook clone. */
export function ProductMock({ className = "" }: { className?: string }) {
  return (
    <div className={`product-stage ${className}`}>
      <div className="product-shell">
        <div className="product-bezel">
          <div className="product-screen">
            <div className="flex h-full min-h-0">
              <aside className="flex w-[22%] flex-col gap-2 border-r border-white/10 bg-[#0b1520] p-2.5 sm:p-3">
                <div className="mb-2 h-2 w-10 rounded-sm bg-signal/80" />
                {["Overview", "Gallons", "Exceptions", "Tanks", "Dispatch"].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={`rounded-sm px-1.5 py-1 text-[0.55rem] sm:text-[0.65rem] ${
                        i === 0
                          ? "bg-white/10 text-white"
                          : "text-white/45"
                      }`}
                    >
                      {item}
                    </div>
                  ),
                )}
              </aside>
              <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[0.65rem] font-semibold text-white sm:text-xs">
                    Daily ops console
                  </p>
                  <span className="rounded-sm bg-teal/20 px-1.5 py-0.5 text-[0.55rem] text-teal sm:text-[0.6rem]">
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[
                    { label: "Gallons today", value: "184.2k" },
                    { label: "Open exceptions", value: "12" },
                    { label: "Tanks online", value: "47" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-sm border border-white/10 bg-white/[0.03] p-1.5 sm:p-2"
                    >
                      <p className="text-[0.5rem] text-white/45 sm:text-[0.58rem]">
                        {stat.label}
                      </p>
                      <p className="font-display text-[0.8rem] font-semibold tracking-tight text-white sm:text-sm">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="relative min-h-0 flex-1 rounded-sm border border-white/10 bg-[#09131c] p-2">
                  <div className="mb-2 flex items-end gap-1 sm:gap-1.5">
                    {[42, 68, 55, 80, 62, 90, 74, 88, 70, 95, 78, 86].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm bg-gradient-to-t from-signal/30 to-signal"
                        style={{ height: `${h * 0.35}%`, minHeight: 8 }}
                      />
                    ))}
                  </div>
                  <div className="space-y-1">
                    {["Terminal lag · Yard B", "Cardlock mismatch · Route 7"].map(
                      (row) => (
                        <div
                          key={row}
                          className="flex items-center justify-between rounded-sm bg-white/[0.04] px-1.5 py-1 text-[0.5rem] text-white/70 sm:text-[0.58rem]"
                        >
                          <span>{row}</span>
                          <span className="text-signal">Review</span>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="product-base" />
        <div className="product-shadow" />
      </div>
    </div>
  );
}

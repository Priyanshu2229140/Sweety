type SummaryCardsProps = {
  average: string;
  lowest: number | string;
  readingCount: number;
};

function SummaryCards({ average, lowest, readingCount }: SummaryCardsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
      {/* Today's Average — Signature Dark Card */}
      <div
        className="glass-card glass-hover relative overflow-hidden p-6 border border-white/10"
        style={{ backgroundColor: "var(--charcoal)" }}
      >
        <div className="absolute -top-16 -right-12 h-48 w-48 rounded-full bg-[#C65D35]/30 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#DCD7CB]">Today's average</p>

            <div className="w-10 h-10 rounded-xl bg-[#C65D35]/20 border border-[#C65D35]/20 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#E1845B]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12h4l3-8 4 16 3-8h4" />
              </svg>
            </div>
          </div>

          <div className="flex items-end gap-2 mt-6">
            <h3 className="text-4xl font-bold tracking-tight text-[#F4F1E8]">
              {average}
            </h3>

            <span className="text-sm text-[#BDB9AF] mb-1">mg/dL</span>
          </div>

          <p className="text-xs text-[#BDB9AF] mt-3">
            Based on today's readings
          </p>
        </div>
      </div>

      {/* Lowest Reading — Theme Aware */}
      <div
        className="glass-card glass-hover relative overflow-hidden p-6 border border-[var(--border)]"
        style={{ backgroundColor: "var(--surface-secondary)" }}
      >
        <div className="absolute -top-12 -right-10 h-36 w-36 rounded-full bg-[#C65D35]/10 dark:bg-[#E1845B]/10 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">Lowest reading</p>

            <div className="w-10 h-10 rounded-xl bg-[#C65D35]/10 dark:bg-[#E1845B]/15 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[var(--primary)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14m-6-6 6 6 6-6" />
              </svg>
            </div>
          </div>

          <div className="flex items-end gap-2 mt-6">
            <h3 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">
              {lowest}
            </h3>

            <span className="text-sm text-[var(--muted)] mb-1">mg/dL</span>
          </div>

          <p className="text-xs text-[var(--muted)] mt-3">Today's minimum</p>
        </div>
      </div>

      {/* Readings Recorded — Theme Aware */}
      <div
        className="glass-card glass-hover relative overflow-hidden p-6 border border-[var(--border)] sm:col-span-2 xl:col-span-1"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <div className="absolute -top-12 -right-10 h-36 w-36 rounded-full bg-[#C65D35]/10 dark:bg-[#E1845B]/10 blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">Readings recorded</p>

            <div className="w-10 h-10 rounded-xl bg-[#C65D35]/10 dark:bg-[#E1845B]/15 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[var(--primary)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <path d="M8 12h8M12 8v8" />
              </svg>
            </div>
          </div>

          <div className="flex items-end gap-2 mt-6">
            <h3 className="text-4xl font-bold tracking-tight text-[var(--foreground)]">
              {readingCount}
            </h3>

            <span className="text-sm text-[var(--muted)] mb-1">today</span>
          </div>

          <p className="text-xs text-[var(--muted)] mt-3">Recorded today</p>
        </div>
      </div>
    </section>
  );
}

export default SummaryCards;

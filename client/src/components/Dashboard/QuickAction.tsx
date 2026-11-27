type QuickActionProps = {
  onAddReading: () => void;
};

function QuickAction({ onAddReading }: QuickActionProps) {
  return (
    <div className="glass-card glass-hover relative overflow-hidden p-6 flex flex-col justify-between border border-[var(--border)] transition-colors duration-300">
      {/* Theme-aware background */}
      <div
        className="absolute inset-0 -z-10"
        style={{ backgroundColor: "var(--surface-secondary)" }}
      />

      {/* Subtle burnt-orange glow */}
      <div className="absolute -top-16 -right-12 h-44 w-44 rounded-full bg-[#C65D35]/15 dark:bg-[#E1845B]/10 blur-3xl pointer-events-none" />

      <div className="relative">
        <p className="text-xs tracking-widest text-[var(--primary)] font-bold">
          QUICK ACTION
        </p>

        <h3 className="text-2xl font-bold mt-4 text-[var(--foreground)]">
          Log a new reading.
        </h3>

        <p className="text-sm text-[var(--muted)] mt-3 leading-relaxed">
          Keep track of your glucose levels by recording your latest
          measurement.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddReading}
        className="relative w-full bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white rounded-xl py-3 mt-8 font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-[#C65D35]/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
      >
        + Add reading
      </button>
    </div>
  );
}

export default QuickAction;

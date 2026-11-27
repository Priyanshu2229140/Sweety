import { useState } from "react";

type Reading = {
  id: number;
  date: string;
  slot: string;
  value: number;
};

type RecentReadingsProps = {
  readings: Reading[];
  onEdit: (reading: Reading) => void;
  onDelete: (id: number) => void;
};

function RecentReadings({ readings, onEdit, onDelete }: RecentReadingsProps) {
  const [showAll, setShowAll] = useState(false);

  // Sort readings by date, newest first
  const sortedReadings = [...readings].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Show only 4 readings by default
  const displayedReadings = showAll
    ? sortedReadings
    : sortedReadings.slice(0, 4);

  return (
    <div className="xl:col-span-2 glass-card glass-hover relative overflow-hidden p-6 border border-[var(--border)] transition-colors duration-300">
      {/* Subtle ambient burnt-orange glow */}
      <div className="absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[#C65D35]/10 dark:bg-[#E1845B]/10 blur-3xl pointer-events-none" />

      <div className="relative">
        {/* Section heading */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-[var(--primary)]" />

              <h3 className="text-lg font-bold text-[var(--foreground)]">
                Recent readings
              </h3>
            </div>

            <p className="text-sm text-[var(--muted)] mt-2 ml-3">
              Your latest glucose measurements
            </p>
          </div>

          {readings.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((previous) => !previous)}
              className="text-sm font-semibold text-[var(--primary)] hover:opacity-75 transition-opacity duration-200"
            >
              {showAll ? "Show less ↑" : "View all →"}
            </button>
          )}
        </div>

        {/* Readings table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm text-left">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                <th className="py-3 pr-4 font-semibold">Date</th>

                <th className="py-3 px-4 font-semibold">Reading slot</th>

                <th className="py-3 px-4 font-semibold text-right">Value</th>

                <th className="py-3 pl-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {displayedReadings.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      {/* Empty state icon */}
                      <div className="w-14 h-14 rounded-2xl bg-[var(--primary-soft)] flex items-center justify-center mb-4">
                        <svg
                          className="w-7 h-7 text-[var(--primary)]"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 3C12 3 5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z" />
                          <path d="M9 15h2l1-3 2 6 1-3h1" />
                        </svg>
                      </div>

                      <p className="font-semibold text-[var(--foreground)]">
                        No readings yet
                      </p>

                      <p className="text-sm text-[var(--muted)] mt-1">
                        Your glucose measurements will appear here.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                displayedReadings.map((reading) => (
                  <tr
                    key={reading.id}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--surface-secondary)]/60 transition-colors duration-200"
                  >
                    <td className="py-4 pr-4 whitespace-nowrap text-[var(--foreground)]">
                      {new Date(reading.date).toLocaleDateString("en-IN")}
                    </td>

                    <td className="py-4 px-4 text-[var(--foreground)]">
                      {reading.slot}
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <span className="font-bold text-[var(--foreground)]">
                        {reading.value}
                      </span>

                      <span className="text-xs text-[var(--muted)] ml-1">
                        mg/dL
                      </span>
                    </td>

                    <td className="py-4 pl-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onEdit(reading)}
                        className="mr-3 text-sm font-semibold text-[var(--primary)] hover:opacity-75 transition-opacity"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(reading.id)}
                        className="text-sm font-semibold text-[var(--primary)] hover:text-red-500 transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default RecentReadings;

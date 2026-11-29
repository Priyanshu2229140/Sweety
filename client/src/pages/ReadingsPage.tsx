import { useMemo, useState } from "react";

type Reading = {
  id: number;
  date: string;
  slot: string;
  value: number;
};

type ReadingsPageProps = {
  readings: Reading[];
  onAddReading: () => void;
  onEdit: (reading: Reading) => void;
  onDelete: (id: number) => void;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getDateInputValue(date: string) {
  const parsed = new Date(date);
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function ReadingsPage({
  readings,
  onAddReading,
  onEdit,
  onDelete,
}: ReadingsPageProps) {
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [visibleCount, setVisibleCount] = useState(10);

  const filteredReadings = useMemo(() => {
    return [...readings]
      .filter((reading) => {
        const date = getDateInputValue(reading.date);

        const matchesSearch =
          reading.slot.toLowerCase().includes(search.toLowerCase()) ||
          String(reading.value).includes(search);

        const matchesFrom = !dateFrom || date >= dateFrom;
        const matchesTo = !dateTo || date <= dateTo;

        const matchesSlot =
          selectedSlot === "all" || reading.slot === selectedSlot;

        return matchesSearch && matchesFrom && matchesTo && matchesSlot;
      })
      .sort((a, b) => {
        const difference =
          new Date(a.date).getTime() - new Date(b.date).getTime();

        return sortOrder === "newest" ? -difference : difference;
      });
  }, [readings, search, dateFrom, dateTo, selectedSlot, sortOrder]);

  const visibleReadings = filteredReadings.slice(0, visibleCount);

  const clearFilters = () => {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setSelectedSlot("all");
    setSortOrder("newest");
    setVisibleCount(10);
  };

  const hasFilters =
    search !== "" || dateFrom !== "" || dateTo !== "" || selectedSlot !== "all";

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[var(--primary)]">
            YOUR HEALTH RECORDS
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--foreground)]">
            My Readings
          </h1>

          <p className="mt-2 text-sm text-[var(--muted)]">
            View, manage and track your blood glucose history.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddReading}
          className="rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] hover:shadow-md active:scale-[0.98]"
        >
          + Add reading
        </button>
      </header>

      {/* Reading history workspace */}
      <section className="glass-card overflow-hidden border border-[var(--border)]">
        {/* Toolbar */}
        <div className="border-b border-[var(--border)] p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[var(--foreground)]">
                Reading history
              </h2>

              <p className="mt-1 text-sm text-[var(--muted)]">
                {filteredReadings.length}{" "}
                {filteredReadings.length === 1 ? "record" : "records"} found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(10);
                }}
                placeholder="Search readings..."
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)] sm:w-64"
              />

              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest")
                }
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--muted)]">
                FROM DATE
              </label>

              <input
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setVisibleCount(10);
                }}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--muted)]">
                TO DATE
              </label>

              <input
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setVisibleCount(10);
                }}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[var(--muted)]">
                READING SLOT
              </label>

              <select
                value={selectedSlot}
                onChange={(e) => {
                  setSelectedSlot(e.target.value);
                  setVisibleCount(10);
                }}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
              >
                <option value="all">All slots</option>
                <option value="Morning fasting">Morning fasting</option>
                <option value="After breakfast">After breakfast</option>
                <option value="After lunch">After lunch</option>
                <option value="After dinner">After dinner</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={clearFilters}
                disabled={!hasFilters && sortOrder === "newest"}
                className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--muted)] transition hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear filters
              </button>
            </div>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left">
            <thead className="bg-[var(--surface-secondary)]">
              <tr className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Reading slot</th>
                <th className="px-6 py-4">Glucose level</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {visibleReadings.map((reading) => (
                <tr
                  key={reading.id}
                  className="border-t border-[var(--border)] transition hover:bg-[var(--surface-secondary)]/50"
                >
                  <td className="px-6 py-5 text-sm font-medium text-[var(--foreground)]">
                    {formatDate(reading.date)}
                  </td>

                  <td className="px-6 py-5 text-sm text-[var(--muted)]">
                    {reading.slot}
                  </td>

                  <td className="px-6 py-5">
                    <span className="font-semibold text-[var(--foreground)]">
                      {reading.value}
                    </span>
                    <span className="ml-1 text-xs text-[var(--muted)]">
                      mg/dL
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(reading)}
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-[var(--primary)] transition hover:bg-[var(--primary-soft)]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(reading.id)}
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredReadings.length === 0 && (
            <div className="px-6 py-16 text-center">
              <p className="font-semibold text-[var(--foreground)]">
                No readings found
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        {/* Mobile reading cards */}
        <div className="space-y-3 p-4 md:hidden">
          {visibleReadings.map((reading) => (
            <article
              key={reading.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[var(--foreground)]">
                    {reading.slot}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {formatDate(reading.date)}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold text-[var(--foreground)]">
                    {reading.value}
                  </p>
                  <p className="text-xs text-[var(--muted)]">mg/dL</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2 border-t border-[var(--border)] pt-3">
                <button
                  type="button"
                  onClick={() => onEdit(reading)}
                  className="flex-1 rounded-lg bg-[var(--primary-soft)] px-3 py-2 text-sm font-semibold text-[var(--primary)]"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(reading.id)}
                  className="flex-1 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-semibold text-red-500"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}

          {filteredReadings.length === 0 && (
            <div className="py-12 text-center">
              <p className="font-semibold text-[var(--foreground)]">
                No readings found
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        {/* Load more */}
        {filteredReadings.length > visibleCount && (
          <div className="border-t border-[var(--border)] p-5 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 10)}
              className="rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              Load more readings
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default ReadingsPage;

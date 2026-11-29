import type { FormEvent } from "react";

type AddReadingFormProps = {
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
  formError: string;
  saving: boolean;
};

function AddReadingForm({
  onSubmit,
  onClose,
  formError,
  saving,
}: AddReadingFormProps) {
  const inputClass =
    "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)]";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[var(--foreground)]";

  return (
    <section className="glass-card relative mb-8 overflow-hidden border border-[var(--border)] p-6 transition-colors duration-300 sm:p-7">
      {/* Subtle accent glow */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#C65D35]/10 blur-3xl" />

      <div className="relative mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            New record
          </p>

          <h3 className="mt-1 text-xl font-bold text-[var(--foreground)]">
            Add glucose reading
          </h3>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Record your latest measurement.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl px-3 py-2 text-xl text-[var(--muted)] transition hover:bg-[var(--surface-secondary)] hover:text-[var(--primary)]"
          aria-label="Close form"
        >
          ✕
        </button>
      </div>

      <form
        className="relative grid grid-cols-1 gap-5 sm:grid-cols-2"
        onSubmit={onSubmit}
      >
        <div>
          <label className={labelClass}>Reading date</label>

          <input
            type="date"
            name="date"
            max={new Date().toLocaleDateString("en-CA")}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Reading slot</label>

          <select name="slot" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select reading slot
            </option>
            <option>Morning fasting</option>
            <option>After breakfast</option>
            <option>After lunch</option>
            <option>After dinner</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Glucose value (mg/dL)</label>

          <input
            type="number"
            name="value"
            min="40"
            max="600"
            step="1"
            required
            placeholder="e.g. 110"
            className={inputClass}
          />
        </div>

        {formError && (
          <p className="sm:col-span-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500">
            {formError}
          </p>
        )}

        <div className="flex items-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-[var(--border)] py-3 text-sm font-semibold text-[var(--foreground)] transition hover:bg-[var(--surface-secondary)]"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save reading"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddReadingForm;

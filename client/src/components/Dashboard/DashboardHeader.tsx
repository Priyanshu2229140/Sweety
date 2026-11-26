type DashboardHeaderProps = {
  userName: string;
  onLogout: () => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

function DashboardHeader({
  userName,
  onLogout,
  theme,
  setTheme,
}: DashboardHeaderProps) {
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isDark = theme === "dark";

  return (
    <header className="flex flex-wrap justify-between items-center gap-5 mb-10">
      {/* Branding and greeting */}
      <div>
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#292824] flex items-center justify-center">
            <svg
              viewBox="0 0 40 40"
              className="w-7 h-7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Sweety logo"
            >
              <path
                d="M20 3C20 3 7 18 7 25C7 32.18 12.82 37 20 37C27.18 37 33 32.18 33 25C33 18 20 3 20 3Z"
                fill="#C65D35"
              />
              <path
                d="M10 24H16L19 17L23 29L26 23H30"
                stroke="#F4F1E8"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide text-[var(--foreground)]">
              SWEETY
            </h1>
            <p className="text-[10px] tracking-wider text-[var(--muted)]">
              BLOOD GLUCOSE TRACKER
            </p>
          </div>
        </div>

        <p className="text-sm text-[var(--muted)]">YOUR HEALTH OVERVIEW</p>

        <h2 className="text-2xl sm:text-3xl font-bold mt-1 text-[var(--foreground)]">
          Good morning!
        </h2>

        <p className="text-sm text-[var(--muted)] mt-1">
          Here's your glucose summary.
        </p>
      </div>

      {/* Profile and actions */}
      <div className="flex items-center gap-4">
        {/* Theme toggle with soft burnt-orange glow */}
        <div className="relative flex items-center justify-center">
          <span
            className="absolute -inset-2 rounded-full bg-[#C65D35]/30 blur-xl"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-pressed={isDark}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            className={`
              relative flex h-11 w-11 shrink-0 items-center justify-center
              rounded-full shadow-md
              transition-all duration-300 ease-in-out
              hover:scale-105 hover:shadow-lg active:scale-95
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#C65D35] focus-visible:ring-offset-2
              ${
                isDark
                  ? "bg-[#292824] text-[#E1845B]"
                  : "bg-[#F4F1E8] text-[#292824]"
              }
            `}
          >
            {/* Sun icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`
                absolute h-5 w-5
                transition-all duration-400 ease-in-out
                ${
                  isDark
                    ? "rotate-90 scale-0 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }
              `}
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
            </svg>

            {/* Moon icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`
                absolute h-5 w-5
                transition-all duration-400 ease-in-out
                ${
                  isDark
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-0 opacity-0"
                }
              `}
            >
              <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
            </svg>
          </button>
        </div>

        {/* User avatar */}
        <div className="w-10 h-10 rounded-full bg-[#292824] text-[#F4F1E8] flex items-center justify-center font-semibold">
          {initials || "U"}
        </div>

        {/* User information */}
        <div>
          <p className="font-semibold text-sm text-[var(--foreground)]">
            {userName}
          </p>
          <p className="text-xs text-[var(--muted)]">Personal account</p>
        </div>

        {/* Logout button */}
        <button
          type="button"
          onClick={onLogout}
          className={`
  ml-4 rounded-lg px-5 py-2 text-sm font-semibold shadow-sm
  transition-all duration-200 hover:bg-[#C65D35]
  hover:text-[#F4F1E8] hover:shadow-md active:scale-95
  ${isDark ? "bg-[#F4F1E8] text-[#292824]" : "bg-[#292824] text-[#F4F1E8]"}
`}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default DashboardHeader;

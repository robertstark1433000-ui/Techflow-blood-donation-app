import { cn } from "../utils/cn";

export function LogoMark({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[13px] bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 shadow-[0_6px_16px_-6px_rgba(177,15,48,0.65)]",
        className,
      )}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" fill="none" className="h-[68%] w-[68%]">
        <path
          d="M16 3.8c0 0-9.1 9.2-9.1 16a9.1 9.1 0 0 0 18.2 0c0-6.8-9.1-16-9.1-16Z"
          fill="white"
          fillOpacity="0.98"
        />
        <path
          d="M9.7 19.3h3.5l1.7-4.4 2.9 8.4 1.8-4.6h2.9"
          stroke="#c41437"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/20" />
    </span>
  );
}

export function Wordmark({
  size = 36,
  tone = "dark",
  subtitle,
  className,
}: {
  size?: number;
  tone?: "dark" | "light";
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      <div className="leading-none">
        <p
          className={cn(
            "text-[15px] font-extrabold tracking-[0.06em]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          TECHFLOW
        </p>
        <p
          className={cn(
            "mt-[3px] text-[8.5px] font-semibold uppercase tracking-[0.2em]",
            tone === "light" ? "text-white/55" : "text-muted/70",
          )}
        >
          {subtitle ?? "Blood coordination"}
        </p>
      </div>
    </div>
  );
}

export function NetworkIllustration() {
  return (
    <div className="relative mx-auto h-[226px] w-full max-w-[318px] select-none">
      <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/55 blur-2xl" />
      <svg
        viewBox="0 0 320 240"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="160" cy="117" r="96" stroke="#E9C9CF" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="160" cy="117" r="65" stroke="#F0DCE0" strokeWidth="1" />
        <path
          d="M80 74c24-20 53-28 79-25M68 158c18 25 45 40 77 43M235 66c17 15 27 35 29 57M245 169c-10 13-24 23-41 29"
          stroke="#E5B7BF"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <path d="M100 62 160 117l78-42M160 117l30 83M160 117l-79 44" stroke="#EAD3D7" strokeWidth="1" />
      </svg>

      <div className="absolute left-1/2 top-[119px] -z-0 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-200/30 animate-soft-pulse" />
      <div className="absolute left-1/2 top-[113px] -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex h-[142px] w-[142px] rotate-[-3deg] items-center justify-center rounded-[42px] border border-white bg-white shadow-[0_22px_50px_-22px_rgba(141,12,38,0.45)]">
          <div className="absolute inset-2 rounded-[36px] border border-brand-50" />
          <div className="flex h-[92px] w-[92px] rotate-[3deg] items-center justify-center rounded-[28px] bg-gradient-to-br from-brand-500 to-brand-800 shadow-[0_16px_32px_-12px_rgba(146,18,48,0.65)]">
            <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12">
              <path
                d="M24 7c0 0-13.2 13.1-13.2 22.6a13.2 13.2 0 0 0 26.4 0C37.2 20.1 24 7 24 7Z"
                fill="white"
                fillOpacity="0.98"
              />
              <path
                d="M15.5 29.7h5.1l2.4-6.3 4 11.5 2.6-6.4h5"
                stroke="#c41437"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-white bg-emerald-500">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="white" strokeWidth="2.6">
              <path d="m5 10.5 3.2 3.1L15 6.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>

      <div className="absolute left-[6px] top-[31px] flex items-center gap-2 rounded-2xl border border-black/[0.04] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-18px_rgba(25,24,28,0.55)] backdrop-blur">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-[11px] font-extrabold text-brand-700">
          O−
        </span>
        <div>
          <p className="text-[10px] font-bold leading-none text-ink">Match found</p>
          <p className="mt-1 text-[9px] font-medium leading-none text-muted">Donor · 1.2 km away</p>
        </div>
      </div>

      <div className="absolute right-0 top-[66px] flex items-center gap-1.5 rounded-full border border-black/[0.04] bg-white px-2.5 py-1.5 shadow-[0_12px_28px_-18px_rgba(25,24,28,0.55)]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-600" />
        </span>
        <p className="text-[9px] font-bold tracking-wide text-ink">2 CRITICAL</p>
      </div>

      <div className="absolute bottom-[6px] left-[28px] flex items-center gap-2.5 rounded-2xl border border-black/[0.04] bg-white/95 px-3 py-2 shadow-[0_12px_28px_-18px_rgba(25,24,28,0.55)]">
        <div className="flex -space-x-2">
          {["IR", "KS", "MN"].map((initials, i) => (
            <span
              key={initials}
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[8px] font-extrabold",
                i === 0 ? "bg-brand-100 text-brand-700" : i === 1 ? "bg-slate-100 text-slate-600" : "bg-amber-100 text-amber-700",
              )}
            >
              {initials}
            </span>
          ))}
        </div>
        <div>
          <p className="text-[10px] font-bold leading-none text-ink">6 donors available</p>
          <p className="mt-1 text-[9px] font-medium leading-none text-muted">Sample compatibility</p>
        </div>
      </div>

      <div className="absolute bottom-[54px] right-[2px] flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 ring-1 ring-emerald-100">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <p className="text-[9px] font-bold text-emerald-700">Request fulfilled</p>
      </div>

      <div className="absolute bottom-[48px] left-[2px] flex h-9 w-9 items-center justify-center rounded-2xl border border-black/[0.04] bg-white text-brand-600 shadow-sm">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-4 w-4">
          <path d="M12 7v10M7 12h10" strokeLinecap="round" />
          <rect x="3" y="3" width="18" height="18" rx="5" />
        </svg>
      </div>
    </div>
  );
}

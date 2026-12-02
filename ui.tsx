import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Info,
  Minus,
  Plus,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { BloodGroup, RequestStatus, Urgency } from "../lib/data";
import { DEMO_NOTE, REQUEST_STATUSES, stockStatus } from "../lib/data";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "soft" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  full?: boolean;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  full,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[14px] font-bold tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100",
        variant === "primary" &&
          "bg-brand-600 text-white shadow-[0_8px_18px_-8px_rgba(216,21,57,0.65)] hover:bg-brand-700",
        variant === "secondary" &&
          "border border-line bg-white text-ink hover:border-ink/20 hover:bg-canvas",
        variant === "soft" && "bg-brand-50 text-brand-700 hover:bg-brand-100",
        variant === "ghost" && "text-muted hover:bg-black/[0.04] hover:text-ink",
        variant === "dark" && "bg-ink text-white hover:bg-black",
        size === "sm" && "h-9 px-3 text-[11.5px]",
        size === "md" && "h-11 px-4 text-[12.5px]",
        size === "lg" && "h-[52px] px-5 text-[13.5px]",
        full && "w-full",
        className,
      )}
      {...props}
    />
  );
}

export function IconButton({
  label,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line/80 bg-white text-ink shadow-[0_2px_6px_rgba(25,24,28,0.03)] transition hover:bg-canvas active:scale-95",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Layout & text                                                       */
/* ------------------------------------------------------------------ */

export function Card({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-[22px] border border-line/80 bg-white shadow-card",
        onClick && "cursor-pointer transition hover:border-line hover:shadow-md active:scale-[0.995]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  title,
  action,
  onAction,
  subtitle,
  className,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <div>
        <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[10.5px] font-medium text-muted">{subtitle}</p>}
      </div>
      {action && (
        <button
          type="button"
          onClick={onAction}
          className="group flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-brand-700 transition hover:text-brand-800"
        >
          {action}
          <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  onBack,
  right,
  eyebrow,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line/70 bg-white px-5 pb-4 pt-4">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="-ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:bg-canvas active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <p className="mb-0.5 text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
            {eyebrow}
          </p>
        )}
        <h1 className="truncate text-[17px] font-extrabold tracking-[-0.025em] text-ink">{title}</h1>
        {subtitle && <p className="mt-0.5 truncate text-[10.5px] font-medium text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Data / status indicators                                            */
/* ------------------------------------------------------------------ */

export function DemoNote({
  className,
  compact = false,
  text = DEMO_NOTE,
}: {
  className?: string;
  compact?: boolean;
  text?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-2.5 rounded-[16px] border border-amber-200/80 bg-amber-50/80 px-3 py-2.5",
        compact && "gap-2 py-2",
        className,
      )}
    >
      <ShieldAlert className="mt-[1px] h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.2} />
      <div className="min-w-0 flex-1">
        <p className="text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-amber-800/80">
          Demo data · not verified
        </p>
        <p
          className={cn(
            "mt-0.5 text-[10px] font-medium leading-[1.5] text-amber-900/75",
            compact && "text-[9px] leading-[1.45]",
          )}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export function SampleTag({ label = "Sample", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2 py-[3px] text-[8px] font-extrabold uppercase tracking-[0.1em] text-muted",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-amber-500" />
      {label}
    </span>
  );
}

const urgencyStyles: Record<Urgency, string> = {
  Critical: "bg-brand-50 text-brand-700 ring-brand-100",
  Urgent: "bg-amber-50 text-amber-700 ring-amber-100",
  Planned: "bg-slate-50 text-slate-600 ring-slate-200/70",
};

export function UrgencyPill({ urgency, className }: { urgency: Urgency; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.08em] ring-1",
        urgencyStyles[urgency],
        className,
      )}
    >
      {urgency === "Critical" ? (
        <AlertTriangle className="h-2.5 w-2.5" strokeWidth={2.6} />
      ) : urgency === "Urgent" ? (
        <Clock3 className="h-2.5 w-2.5" strokeWidth={2.6} />
      ) : (
        <span className="h-1 w-1 rounded-full bg-current" />
      )}
      {urgency}
    </span>
  );
}

const statusStyles: Record<RequestStatus, { pill: string; dot: string }> = {
  Pending: { pill: "bg-amber-50 text-amber-700 ring-amber-200/80", dot: "bg-amber-500" },
  Accepted: { pill: "bg-sky-50 text-sky-700 ring-sky-200/80", dot: "bg-sky-500" },
  "Donor Contacted": { pill: "bg-violet-50 text-violet-700 ring-violet-200/80", dot: "bg-violet-500" },
  Fulfilled: { pill: "bg-emerald-50 text-emerald-700 ring-emerald-200/80", dot: "bg-emerald-500" },
};

export function StatusPill({ status, className }: { status: RequestStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-extrabold ring-1",
        statusStyles[status].pill,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", statusStyles[status].dot)} />
      {status}
    </span>
  );
}

export function BloodGroupTag({
  group,
  size = "md",
  className,
}: {
  group: BloodGroup;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl bg-brand-50 font-extrabold tracking-tight text-brand-700 ring-1 ring-brand-100",
        size === "sm" && "h-7 min-w-8 px-1.5 text-[11px]",
        size === "md" && "h-11 w-11 text-[16px]",
        size === "lg" && "h-[54px] w-[54px] rounded-[16px] text-[19px]",
        className,
      )}
    >
      {group}
    </span>
  );
}

export function StockPill({ units }: { units: number }) {
  const status = stockStatus(units);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide",
        status === "Critical" && "bg-brand-50 text-brand-700",
        status === "Low" && "bg-amber-50 text-amber-700",
        status === "Healthy" && "bg-emerald-50 text-emerald-700",
      )}
    >
      <span
        className={cn(
          "h-1 w-1 rounded-full",
          status === "Critical" && "bg-brand-500",
          status === "Low" && "bg-amber-500",
          status === "Healthy" && "bg-emerald-500",
        )}
      />
      {status}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Avatars                                                             */
/* ------------------------------------------------------------------ */

const tints: Record<string, string> = {
  rose: "bg-brand-100 text-brand-800",
  slate: "bg-slate-200 text-slate-700",
  amber: "bg-amber-100 text-amber-800",
  emerald: "bg-emerald-100 text-emerald-800",
  violet: "bg-violet-100 text-violet-800",
  sky: "bg-sky-100 text-sky-800",
  orange: "bg-orange-100 text-orange-800",
  teal: "bg-teal-100 text-teal-800",
  grey: "bg-zinc-200 text-zinc-700",
};

export function Avatar({
  initials,
  size = 40,
  tint = "rose",
  online,
  className,
}: {
  initials: string;
  size?: number;
  tint?: string;
  online?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)} style={{ width: size, height: size }}>
      <span
        className={cn(
          "flex h-full w-full items-center justify-center rounded-full font-extrabold tracking-tight ring-2 ring-white",
          tints[tint] ?? tints.rose,
        )}
        style={{ fontSize: Math.round(size * 0.31) }}
      >
        {initials}
      </span>
      {online && (
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-[26px] w-[46px] shrink-0 items-center rounded-full transition-colors duration-200",
        checked ? "bg-brand-600" : "bg-zinc-200",
      )}
    >
      <span
        className={cn(
          "absolute h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-[23px]" : "translate-x-[3px]",
        )}
      />
    </button>
  );
}

export function UnitStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Decrease units"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={value <= 1}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:bg-canvas disabled:opacity-35"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <div className="min-w-12 text-center">
        <span className="text-[20px] font-extrabold tracking-tight text-ink">{value}</span>
        <span className="ml-1 text-[10px] font-semibold text-muted">{value === 1 ? "unit" : "units"}</span>
      </div>
      <button
        type="button"
        aria-label="Increase units"
        onClick={() => onChange(Math.min(10, value + 1))}
        disabled={value >= 10}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:bg-canvas disabled:opacity-35"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stepper                                                             */
/* ------------------------------------------------------------------ */

export function StatusProgress({
  status,
  className,
}: {
  status: RequestStatus;
  className?: string;
}) {
  const activeIndex = REQUEST_STATUSES.indexOf(status);
  const pct = status === "Fulfilled" ? 100 : (activeIndex / (REQUEST_STATUSES.length - 1)) * 100;

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        <div className="absolute left-[12%] right-[12%] top-[8px] h-[2px] rounded-full bg-line">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="relative grid grid-cols-4">
          {REQUEST_STATUSES.map((step, index) => {
            const done = status === "Fulfilled" ? true : index < activeIndex;
            const active = index === activeIndex;
            return (
              <div key={step} className="flex flex-col items-center">
                <span
                  className={cn(
                    "flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 bg-white transition",
                    (done || active) && "border-brand-600 bg-brand-600 text-white",
                    active && status !== "Fulfilled" && "ring-[3px] ring-brand-100",
                    !done && !active && "border-zinc-200 text-zinc-300",
                  )}
                >
                  {done || status === "Fulfilled" ? (
                    <Check className="h-2.5 w-2.5" strokeWidth={3.2} />
                  ) : active ? (
                    <span className="h-1 w-1 rounded-full bg-white" />
                  ) : (
                    <span className="h-1 w-1 rounded-full bg-zinc-300" />
                  )}
                </span>
                <span
                  className={cn(
                    "mt-1.5 max-w-[64px] text-center text-[8px] font-bold leading-[1.25]",
                    index <= activeIndex ? "text-ink" : "text-muted/60",
                  )}
                >
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Overlays                                                            */
/* ------------------------------------------------------------------ */

function useOverlayRoot() {
  const [node, setNode] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setNode(document.getElementById("phone-overlay"));
  }, []);
  return node;
}

export function Sheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const root = useOverlayRoot();

  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open || !root) return null;

  return createPortal(
    <div className="pointer-events-auto absolute inset-0 z-[100] flex flex-col justify-end">
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="animate-sheet relative max-h-[88%] overflow-y-auto rounded-t-[30px] bg-white px-5 pb-6 pt-2.5 shadow-[0_-20px_50px_-20px_rgba(25,24,28,0.4)] no-scrollbar"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-zinc-200" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-extrabold tracking-[-0.025em] text-ink">{title}</h2>
            {subtitle && <p className="mt-1 text-[11px] font-medium leading-relaxed text-muted">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-canvas text-muted transition hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4">{children}</div>
        {footer && <div className="mt-5">{footer}</div>}
      </div>
    </div>,
    root,
  );
}

export type ToastTone = "success" | "info" | "warning";

export function Toast({
  message,
  tone = "success",
  onClose,
}: {
  message: string;
  tone?: ToastTone;
  onClose: () => void;
}) {
  const root = useOverlayRoot();
  if (!root) return null;

  return createPortal(
    <div className="pointer-events-none absolute inset-x-3 bottom-[104px] z-[120] flex justify-center">
      <div
        role="status"
        aria-live="polite"
        className="animate-screen pointer-events-auto flex w-full max-w-[340px] items-start gap-2.5 rounded-2xl bg-ink px-3.5 py-3 text-white shadow-[0_16px_38px_-12px_rgba(0,0,0,0.5)]"
      >
        {tone === "success" ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        ) : tone === "warning" ? (
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        ) : (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
        )}
        <p className="flex-1 text-[10.5px] font-semibold leading-[1.5]">{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss"
          className="text-white/50 transition hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>,
    root,
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <Card className="flex flex-col items-center px-6 py-9 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-muted">
        {icon}
      </div>
      <p className="text-[13px] font-extrabold text-ink">{title}</p>
      <p className="mt-1 max-w-[240px] text-[10.5px] font-medium leading-relaxed text-muted">{body}</p>
      {action && <div className="mt-4">{action}</div>}
    </Card>
  );
}

export function InfoBanner({
  children,
  tone = "info",
  className,
}: {
  children: ReactNode;
  tone?: "info" | "brand" | "success";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-2 rounded-[14px] px-3 py-2.5 text-[10px] font-medium leading-[1.5] ring-1",
        tone === "info" && "bg-sky-50 text-sky-800 ring-sky-100",
        tone === "brand" && "bg-brand-50 text-brand-800 ring-brand-100",
        tone === "success" && "bg-emerald-50 text-emerald-800 ring-emerald-100",
        className,
      )}
    >
      <Info className="mt-[1px] h-3.5 w-3.5 shrink-0 opacity-80" />
      <p>{children}</p>
    </div>
  );
}

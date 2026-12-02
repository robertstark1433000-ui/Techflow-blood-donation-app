import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock3,
  Droplets,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Wordmark } from "../components/brand";
import { NotificationBell } from "../components/chrome";
import {
  Avatar,
  BloodGroupTag,
  Button,
  Card,
  DemoNote,
  InfoBanner,
  StatusPill,
  StatusProgress,
  UrgencyPill,
} from "../components/ui";
import type { BloodRequest, Notification, UserProfile } from "../lib/data";
import { cn } from "../utils/cn";

type TrackingTab = "active" | "fulfilled";

export function TrackingScreen({
  requests,
  profile,
  notifications,
  unreadCount,
  highlightedId,
  onNewRequest,
  onOpenMatch,
  onAdvanceStatus,
  onOpenNotifications,
  onOpenProfile,
  onOpenInventory,
}: {
  requests: BloodRequest[];
  profile: UserProfile;
  notifications: Notification[];
  unreadCount: number;
  highlightedId?: string | null;
  onNewRequest: () => void;
  onOpenMatch: (request: BloodRequest) => void;
  onAdvanceStatus: (requestId: string) => void;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onOpenInventory: () => void;
}) {
  const [tab, setTab] = useState<TrackingTab>("active");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const active = useMemo(() => requests.filter((request) => request.status !== "Fulfilled"), [requests]);
  const fulfilled = useMemo(() => requests.filter((request) => request.status === "Fulfilled"), [requests]);
  const visible = tab === "active" ? active : fulfilled;

  const waitingOnDonor = active.filter(
    (request) => request.status === "Accepted" || request.status === "Pending",
  ).length;
  const donorConfirmed = active.filter((request) => request.status === "Donor Contacted").length;
  const unread = notifications.filter((notification) => !notification.read).length;

  return (
    <div className="min-h-full bg-canvas pb-6">
      <div className="border-b border-line/70 bg-white px-5 pb-4 pt-3">
        <header className="flex items-center justify-between">
          <Wordmark size={31} subtitle="Blood coordination" />
          <div className="flex items-center gap-2">
            <NotificationBell unread={unreadCount} onClick={onOpenNotifications} />
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label="Open profile"
              className="rounded-full transition active:scale-95"
            >
              <Avatar initials={profile.initials} size={35} tint="rose" />
            </button>
          </div>
        </header>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
              Coordination timeline
            </p>
            <h1 className="mt-1 text-[21px] font-extrabold tracking-[-0.04em] text-ink">Request tracking</h1>
            <p className="mt-0.5 text-[9.5px] font-medium text-muted">
              From pending to fulfilled — sample updates
            </p>
          </div>
          <Button size="sm" onClick={onNewRequest} className="shrink-0">
            New request
          </Button>
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        <div className="grid grid-cols-3 gap-2">
          <TrackStat value={active.length} label="In progress" accent />
          <TrackStat value={waitingOnDonor} label="Awaiting donor" />
          <TrackStat value={donorConfirmed} label="Contacted" />
        </div>

        <DemoNote
          compact
          text="All requests, updates and contacts below are sample entries. Statuses do not reflect a real hospital."
        />

        <div className="rounded-[14px] border border-line/80 bg-white p-1">
          <div className="grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setTab("active")}
              className={cn(
                "flex h-9 items-center justify-center gap-1.5 rounded-[11px] text-[10px] font-extrabold transition",
                tab === "active" ? "bg-ink text-white shadow-sm" : "text-muted hover:bg-canvas",
              )}
            >
              In progress
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[8px]",
                  tab === "active" ? "bg-white/15 text-white" : "bg-canvas text-muted",
                )}
              >
                {active.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setTab("fulfilled")}
              className={cn(
                "flex h-9 items-center justify-center gap-1.5 rounded-[11px] text-[10px] font-extrabold transition",
                tab === "fulfilled" ? "bg-ink text-white shadow-sm" : "text-muted hover:bg-canvas",
              )}
            >
              Fulfilled
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[8px]",
                  tab === "fulfilled" ? "bg-white/15 text-white" : "bg-canvas text-muted",
                )}
              >
                {fulfilled.length}
              </span>
            </button>
          </div>
        </div>

        {unread > 0 && (
          <button
            type="button"
            onClick={onOpenNotifications}
            className="flex w-full items-center gap-2.5 rounded-[16px] border border-brand-100 bg-brand-50/60 px-3 py-2.5 text-left"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
              <RefreshCw className="h-3.5 w-3.5" />
            </span>
            <span className="flex-1 text-[9.5px] font-bold text-brand-900">
              {unread} unread demo alert{unread === 1 ? "" : "s"} — tap to review
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-brand-600" />
          </button>
        )}

        <div className="space-y-3">
          {visible.map((request) => {
            const expanded = expandedId === request.id;
            const isNew = highlightedId === request.id && request.status !== "Fulfilled";
            return (
              <Card
                key={request.id}
                className={cn(
                  "overflow-hidden",
                  isNew && "border-brand-200 shadow-[0_12px_30px_-22px_rgba(177,15,48,0.55)]",
                )}
              >
                {isNew && (
                  <div className="flex items-center justify-between bg-gradient-to-r from-brand-600 to-brand-500 px-3.5 py-1.5">
                    <span className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-white">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      Latest sample request
                    </span>
                    <span className="text-[7.5px] font-bold text-white/70">no real alert sent</span>
                  </div>
                )}

                <div className="p-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-extrabold tracking-wide text-muted">{request.id}</span>
                      <span className="h-1 w-1 rounded-full bg-line" />
                      <span className="text-[8.5px] font-semibold text-muted">{request.postedAt}</span>
                    </div>
                    <StatusPill status={request.status} />
                  </div>

                  <div className="mt-2.5 flex items-start gap-3">
                    <BloodGroupTag group={request.group} size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-[12.5px] font-extrabold tracking-tight text-ink">
                          {request.hospital}
                        </p>
                        <UrgencyPill urgency={request.urgency} className="shrink-0" />
                      </div>
                      <p className="mt-0.5 flex items-center gap-1 text-[9px] font-semibold text-muted">
                        <MapPin className="h-2.5 w-2.5 shrink-0 text-brand-500" />
                        {request.area} · {request.distance}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2.5">
                        <span className="flex items-center gap-1 text-[9px] font-bold text-ink">
                          <Droplets className="h-3 w-3 text-brand-500" />
                          {request.units} {request.units === 1 ? "unit" : "units"}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-line" />
                        <span className="flex items-center gap-1 text-[9px] font-bold text-muted">
                          <Clock3 className="h-3 w-3" />
                          {request.neededBy}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-[14px] bg-canvas/70 px-3 py-3">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-[8px] font-extrabold uppercase tracking-[0.12em] text-muted">
                        Request journey
                      </p>
                      <span className="text-[7.5px] font-semibold text-muted/70">
                        Step {request.status === "Fulfilled" ? 4 : ["Pending", "Accepted", "Donor Contacted"].indexOf(request.status) + 1} of 4
                      </span>
                    </div>
                    <StatusProgress status={request.status} />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : request.id)}
                      className="flex h-8 items-center gap-1 rounded-full px-1 text-[9px] font-extrabold text-muted transition hover:text-ink"
                    >
                      {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                      {expanded ? "Hide details" : "Track details"}
                    </button>

                    {request.status === "Fulfilled" ? (
                      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[8.5px] font-extrabold text-emerald-700">
                        <Check className="h-3 w-3" strokeWidth={3} />
                        Completed
                      </span>
                    ) : (
                      <Button
                        size="sm"
                        variant={request.status === "Donor Contacted" ? "secondary" : "primary"}
                        className="h-8 rounded-full px-3 text-[9px]"
                        onClick={() => onOpenMatch(request)}
                      >
                        {request.status === "Donor Contacted" ? "View donors" : "Find donors"}
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    )}
                  </div>

                  {expanded && (
                    <div className="animate-screen mt-2 border-t border-line/70 pt-3">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="flex items-center gap-1 rounded-lg bg-canvas px-2 py-1 text-[8.5px] font-bold text-muted">
                            <Stethoscope className="h-2.5 w-2.5" />
                            {request.patient}
                          </span>
                          <span className="flex items-center gap-1 rounded-lg bg-canvas px-2 py-1 text-[8.5px] font-bold text-muted">
                            <UserRound className="h-2.5 w-2.5" />
                            {request.requester}
                          </span>
                        </div>

                        <div className="relative ml-1.5 border-l border-line pl-4">
                          {request.timeline.map((event, index) => {
                            const isLast = index === request.timeline.length - 1;
                            return (
                              <div key={`${event.status}-${index}`} className={cn(isLast ? "pb-0" : "pb-3")}>
                                <span
                                  className={cn(
                                    "absolute -left-[5px] mt-[3px] flex h-[9px] w-[9px] items-center justify-center rounded-full border-2 border-white",
                                    isLast ? "bg-brand-600 ring-2 ring-brand-100" : "bg-zinc-300",
                                  )}
                                />
                                <div className="flex items-baseline justify-between gap-2">
                                  <p className="text-[9.5px] font-extrabold text-ink">{event.label}</p>
                                  <span className="shrink-0 text-[8px] font-bold text-muted/70">{event.time}</span>
                                </div>
                                {event.note && (
                                  <p className="mt-0.5 text-[8.5px] font-medium leading-relaxed text-muted">
                                    {event.note}
                                  </p>
                                )}
                                <span className="mt-1 inline-flex rounded bg-canvas px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-muted">
                                  {event.status}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {request.status !== "Fulfilled" && (
                          <button
                            type="button"
                            onClick={() => {
                              onAdvanceStatus(request.id);
                              if (request.status === "Donor Contacted") setTab("fulfilled");
                            }}
                            className="flex w-full items-center gap-2 rounded-xl border border-dashed border-brand-200 bg-brand-50/40 px-3 py-2.5 text-left transition hover:bg-brand-50"
                          >
                            <RefreshCw className="h-3.5 w-3.5 shrink-0 text-brand-600" />
                            <span className="flex-1">
                              <span className="block text-[9px] font-extrabold text-brand-900">
                                Simulate next update
                              </span>
                              <span className="mt-0.5 block text-[8px] font-medium text-brand-900/60">
                                Demo control — no real status is shared
                              </span>
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-brand-600" />
                          </button>
                        )}

                        {request.notes && (
                          <div className="flex items-start gap-1.5 rounded-lg bg-amber-50 px-2.5 py-2">
                            <ShieldAlert className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
                            <p className="text-[8.5px] font-medium leading-relaxed text-amber-900/75">
                              {request.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {visible.length === 0 && (
          <Card className="flex flex-col items-center px-6 py-9 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-muted">
              <ClipboardList className="h-5 w-5" />
            </span>
            <p className="mt-3 text-[13px] font-extrabold text-ink">
              {tab === "active" ? "No active sample requests" : "Nothing fulfilled yet"}
            </p>
            <p className="mt-1 max-w-[220px] text-[10px] font-medium leading-relaxed text-muted">
              {tab === "active"
                ? "Create a sample request to watch it move through the coordination timeline."
                : "Completed demo requests will appear here with their full timeline."}
            </p>
            {tab === "active" && (
              <Button size="sm" className="mt-4" onClick={onNewRequest}>
                Create request
              </Button>
            )}
          </Card>
        )}

        <button
          type="button"
          onClick={onOpenInventory}
          className="flex w-full items-center gap-3 rounded-[18px] border border-line/80 bg-white p-3.5 text-left shadow-card transition hover:border-zinc-300"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Building2 className="h-4 w-4" />
          </span>
          <span className="flex-1">
            <span className="block text-[10.5px] font-extrabold text-ink">Coordinate with a blood bank</span>
            <span className="mt-0.5 block text-[8.5px] font-medium text-muted">
              Check sample inventory for backup units
            </span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 text-muted" />
        </button>

        <InfoBanner tone="info">
          Statuses are manually advanced in this prototype. No SMS, call or hospital confirmation takes place.
        </InfoBanner>

        <p className="pb-2 text-center text-[8.5px] font-medium leading-relaxed text-muted/70">
          Sample requests only · not a verified medical service
        </p>
      </div>
    </div>
  );
}

function TrackStat({ value, label, accent }: { value: number; label: string; accent?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[16px] border px-2.5 py-2.5 shadow-card",
        accent ? "border-brand-100 bg-brand-50/70" : "border-line/80 bg-white",
      )}
    >
      <p className={cn("text-[17px] font-extrabold leading-none tracking-tight", accent ? "text-brand-700" : "text-ink")}>
        {value}
      </p>
      <p className="mt-1 truncate text-[7.5px] font-bold uppercase tracking-[0.05em] text-muted">{label}</p>
    </div>
  );
}

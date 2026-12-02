import {
  ArrowRight,
  BellRing,
  CalendarHeart,
  ChevronDown,
  ChevronRight,
  Clock3,
  Droplets,
  HeartPulse,
  MapPin,
  Navigation,
  Siren,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Wordmark } from "../components/brand";
import { AvailabilityDot, NotificationBell } from "../components/chrome";
import {
  Avatar,
  BloodGroupTag,
  Card,
  DemoNote,
  SectionHeader,
  UrgencyPill,
} from "../components/ui";
import type { BloodRequest, Notification, RequestStatus, Role, UserProfile } from "../lib/data";
import { sampleDonors, urgencyRank } from "../lib/data";
import { cn } from "../utils/cn";

type RequestFilter = "All" | "Critical" | "Nearest";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function DashboardScreen({
  role,
  profile,
  requests,
  notifications,
  unreadCount,
  available,
  onOpenNotifications,
  onNavigate,
  onOpenMatch,
  onOpenProfile,
}: {
  role: Role;
  profile: UserProfile;
  requests: BloodRequest[];
  notifications: Notification[];
  unreadCount: number;
  available: boolean;
  onOpenNotifications: () => void;
  onNavigate: (screen: "inventory" | "tracking" | "profile" | "matching") => void;
  onOpenMatch: (request: BloodRequest) => void;
  onOpenProfile: () => void;
}) {
  const [filter, setFilter] = useState<RequestFilter>("All");

  const activeRequests = useMemo(() => {
    let list = requests.filter((request) => request.status !== "Fulfilled");
    if (filter === "Critical") list = list.filter((request) => request.urgency === "Critical");
    return [...list].sort((a, b) => {
      if (filter === "Nearest") {
        return Number.parseFloat(a.distance) - Number.parseFloat(b.distance);
      }
      return urgencyRank(a.urgency) - urgencyRank(b.urgency);
    });
  }, [requests, filter]);

  const shownRequests = activeRequests.slice(0, 3);
  const criticalCount = requests.filter(
    (request) => request.urgency === "Critical" && request.status !== "Fulfilled",
  ).length;
  const unitsNeeded = activeRequests.reduce((sum, request) => sum + request.units, 0);
  const nearbyDonors = [...sampleDonors]
    .filter((donor) => donor.availability !== "Unavailable")
    .sort((a, b) => a.distanceValue - b.distanceValue)
    .slice(0, 4);
  const featured = activeRequests[0] ?? requests[0];

  const roleDescription: Record<Role, string> = {
    Donor: "Available to donate",
    Hospital: "Care team workspace",
    NGO: "Community workspace",
    "Blood Bank": "Inventory workspace",
  };

  return (
    <div className="min-h-full bg-canvas pb-6">
      <div className="bg-white px-5 pb-4 pt-3">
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
              <Avatar initials={profile.initials} size={35} tint="rose" online={available} />
            </button>
          </div>
        </header>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-muted">{greeting()}, {profile.name.split(" ")[0]}</p>
            <h1 className="mt-0.5 text-[21px] font-extrabold leading-tight tracking-[-0.035em] text-ink">
              Let&apos;s coordinate care.
            </h1>
          </div>
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-white px-2 py-1 text-[8.5px] font-extrabold text-ink transition hover:bg-canvas"
          >
            {role}
            <ChevronDown className="h-3 w-3 text-muted" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] font-bold text-muted">
            <MapPin className="h-3 w-3 shrink-0 text-brand-600" strokeWidth={2.4} />
            <span className="truncate">{profile.area}</span>
            <span className="shrink-0 rounded-full bg-canvas px-1.5 py-0.5 text-[8px] font-extrabold text-muted">
              5 km
            </span>
          </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <AvailabilityDot available={available} />
              <span className="sr-only">{roleDescription[role]}</span>
            </span>
        </div>
      </div>

      <div className="space-y-5 px-4 pt-4">
        {featured && (
          <button
            type="button"
            onClick={() => onOpenMatch(featured)}
            className="group relative w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 p-4 text-left text-white shadow-[0_18px_36px_-20px_rgba(146,18,48,0.8)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border border-white/15" />
            <div className="pointer-events-none absolute -right-2 -top-4 h-24 w-24 rounded-full border border-white/10" />
            <div className="dotted-grid pointer-events-none absolute inset-0 opacity-35" />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute -bottom-8 right-4 h-32 w-32 rotate-[-8deg] text-white/[0.07]"
              aria-hidden="true"
            >
              <path
                d="M12 2.4S2.8 12.1 2.8 19a9.2 9.2 0 0 0 18.4 0C21.2 12.1 12 2.4 12 2.4Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.12em] ring-1 ring-white/15 backdrop-blur">
                <Siren className="h-2.5 w-2.5" />
                Urgent near you
              </span>
              <span className="flex items-center gap-1 text-[8.5px] font-bold text-white/70">
                {criticalCount} critical
                <span className="h-1 w-1 rounded-full bg-white/40" />
                Sample
              </span>
            </div>

            <div className="relative mt-3.5 flex items-end gap-2.5">
              <span className="text-[42px] font-extrabold leading-none tracking-[-0.06em]">
                {activeRequests.length}
              </span>
              <div className="pb-0.5">
                <p className="text-[13px] font-extrabold leading-tight">requests need attention</p>
                <p className="mt-0.5 text-[9.5px] font-medium leading-snug text-white/75">
                  {unitsNeeded} units needed · {nearbyDonors.length * 6} compatible donors nearby
                </p>
              </div>
            </div>

            <div className="relative mt-4 flex items-center justify-between border-t border-white/15 pt-3">
              <span className="flex items-center gap-1.5 text-[9.5px] font-bold text-white/90">
                <HeartPulse className="h-3.5 w-3.5" />
                Every minute matters
              </span>
              <span className="flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-[9.5px] font-extrabold text-brand-700 transition group-hover:gap-2.5">
                Review request
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </button>
        )}

        <div className="grid grid-cols-3 gap-2">
          <MiniStat label="Active" value={activeRequests.length} icon={<Siren className="h-3.5 w-3.5" />} />
          <MiniStat label="Nearby" value={24} icon={<UsersRound className="h-3.5 w-3.5" />} />
          <MiniStat label="Units" value={unitsNeeded} icon={<Droplets className="h-3.5 w-3.5" />} />
        </div>

        <section>
          <SectionHeader
            title="Urgent blood requests"
            subtitle="Matched to your location and role"
            action="See all"
            onAction={() => onNavigate("tracking")}
          />
          <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-0.5">
            {(["All", "Critical", "Nearest"] as RequestFilter[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={cn(
                  "flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[9.5px] font-bold transition",
                  filter === option
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-muted hover:border-zinc-300 hover:text-ink",
                )}
              >
                {option === "Critical" && (
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      filter === option ? "bg-brand-300" : "bg-brand-500",
                    )}
                  />
                )}
                {option === "Nearest" && <Navigation className="h-2.5 w-2.5" />}
                {option}
              </button>
            ))}
          </div>

          <div className="mt-3 space-y-2.5">
            {shownRequests.map((request) => (
              <RequestCard key={request.id} request={request} onOpen={() => onOpenMatch(request)} />
            ))}
            {shownRequests.length === 0 && (
              <Card className="px-4 py-6 text-center">
                <p className="text-[11px] font-bold text-ink">No demo requests in this filter</p>
                <p className="mt-1 text-[9.5px] text-muted">Try &ldquo;All&rdquo; to see the sample board.</p>
              </Card>
            )}
          </div>

          <DemoNote
            compact
            className="mt-3"
            text="Sample requests are illustrative and not verified. Do not use for real emergencies."
          />
        </section>

        <section>
          <SectionHeader
            title="Nearby donors"
            subtitle="Available profiles · approximate distance"
            action="View all"
            onAction={() => featured && onOpenMatch(featured)}
          />
          <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1">
            {nearbyDonors.map((donor) => (
              <div
                key={donor.id}
                className="w-[143px] shrink-0 snap-start rounded-[19px] border border-line/80 bg-white p-3 shadow-card"
              >
                <div className="flex items-start justify-between gap-1">
                  <Avatar initials={donor.initials} tint={donor.tint} size={36} online />
                  <span className="flex items-center gap-1 rounded-full bg-brand-50 px-1.5 py-0.5 text-[9px] font-extrabold text-brand-700">
                    <Droplets className="h-2.5 w-2.5" />
                    {donor.group}
                  </span>
                </div>
                <p className="mt-2.5 truncate text-[11px] font-extrabold tracking-tight text-ink">{donor.name}</p>
                <p className="mt-0.5 flex items-center gap-1 text-[8.5px] font-semibold text-muted">
                  <MapPin className="h-2.5 w-2.5 text-brand-500" />
                  {donor.distance} · {donor.area}
                </p>
                <div className="mt-2 flex items-center gap-1 border-t border-line/70 pt-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[8px] font-bold text-emerald-700">{donor.availability}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 px-1 text-[8.5px] font-medium leading-relaxed text-muted/80">
            Sample donor availability — not verified. Distances are approximate.
          </p>
        </section>

        <section>
          <SectionHeader
            title="Updates & alerts"
            subtitle={`${unreadCount} unread demo notifications`}
            action="Open inbox"
            onAction={onOpenNotifications}
          />
          <Card className="mt-3 divide-y divide-line/70 overflow-hidden">
            {notifications.slice(0, 2).map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={onOpenNotifications}
                className="flex w-full items-center gap-3 px-3.5 py-3 text-left transition hover:bg-canvas/70"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                    notification.type === "request" && "bg-brand-50 text-brand-600",
                    notification.type === "donation" && "bg-emerald-50 text-emerald-600",
                    notification.type === "drive" && "bg-violet-50 text-violet-600",
                    notification.type === "system" && "bg-zinc-100 text-zinc-500",
                  )}
                >
                  {notification.type === "request" ? (
                    <BellRing className="h-4 w-4" />
                  ) : notification.type === "drive" ? (
                    <CalendarHeart className="h-4 w-4" />
                  ) : (
                    <HeartPulse className="h-4 w-4" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-[10.5px] font-extrabold text-ink">{notification.title}</span>
                    {!notification.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />}
                  </span>
                  <span className="mt-0.5 block truncate text-[9px] font-medium text-muted">
                    {notification.body}
                  </span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted/50" />
              </button>
            ))}
          </Card>
        </section>

        <div className="flex items-center gap-2.5 rounded-[18px] border border-line/80 bg-white px-3.5 py-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Droplets className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-extrabold text-ink">
              {role === "Donor" ? "Your availability is on" : `${role} tools are ready`}
            </p>
            <p className="mt-0.5 text-[9px] font-medium text-muted">
              {role === "Donor"
                ? "You're eligible to donate again in 16 days."
                : "Explore demo tools built for your workspace."}
            </p>
          </div>
          <button
            type="button"
            onClick={role === "Blood Bank" ? () => onNavigate("inventory") : onOpenProfile}
            className="flex h-7 shrink-0 items-center rounded-full bg-canvas px-2.5 text-[8.5px] font-extrabold text-ink transition hover:bg-zinc-200"
          >
            {role === "Blood Bank" ? "Stock" : "Manage"}
          </button>
        </div>

        <p className="pb-2 text-center text-[8.5px] font-medium leading-relaxed text-muted/70">
          TECHFLOW college prototype · not a real medical emergency service
        </p>
      </div>
    </div>
  );
}

function MiniStat({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-line/80 bg-white px-2.5 py-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
            {icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-extrabold leading-none tracking-tight text-ink">{value}</p>
            <p className="mt-0.5 truncate text-[7.5px] font-bold uppercase tracking-wide text-muted">{label}</p>
          </div>
    </div>
  );
}

const statusAccent: Record<RequestStatus, string> = {
  Pending: "text-amber-700",
  Accepted: "text-sky-700",
  "Donor Contacted": "text-violet-700",
  Fulfilled: "text-emerald-700",
};

function RequestCard({ request, onOpen }: { request: BloodRequest; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group w-full rounded-[21px] border border-line/80 bg-white p-3.5 text-left shadow-card transition hover:border-zinc-300 hover:shadow-[0_10px_24px_-20px_rgba(25,24,28,0.5)] active:scale-[0.995]"
    >
      <div className="flex items-start gap-3">
        <div className="relative">
          <BloodGroupTag group={request.group} size="lg" />
          <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-brand-600">
            <HeartPulse className="h-1.5 w-1.5 text-white" strokeWidth={3} />
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-extrabold tracking-[-0.01em] text-ink">
                {request.hospital}
              </p>
              <p className="mt-0.5 flex items-center gap-1 truncate text-[9px] font-semibold text-muted">
                <MapPin className="h-2.5 w-2.5 shrink-0 text-brand-500" />
                {request.area} · {request.distance}
              </p>
            </div>
            <UrgencyPill urgency={request.urgency} className="shrink-0" />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-1 text-[9px] font-bold text-ink">
              <Droplets className="h-3 w-3 text-brand-500" />
              {request.units} {request.units === 1 ? "unit" : "units"}
            </span>
            <span className="h-1 w-1 rounded-full bg-line" />
            <span className="flex items-center gap-1 text-[9px] font-bold text-muted">
              <Clock3 className="h-3 w-3" />
              Needed {request.neededBy}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-line/70 pt-2.5">
        <span className="flex items-center gap-1.5 text-[8.5px] font-semibold text-muted">
          <span className={cn("h-1.5 w-1.5 rounded-full bg-current", statusAccent[request.status])} />
          {request.status} · {request.postedAt}
        </span>
        <span className="flex items-center gap-1 text-[9px] font-extrabold text-brand-700">
          View matches
          <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

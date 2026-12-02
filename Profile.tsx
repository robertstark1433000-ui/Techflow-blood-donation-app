import {
  Activity,
  ArrowRight,
  CalendarHeart,
  Check,
  ChevronRight,
  CircleUserRound,
  Droplets,
  Heart,
  HeartPulse,
  History,
  LogOut,
  MapPin,
  Pencil,
  Phone,
  Repeat2,
  ShieldAlert,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";
import { Wordmark } from "../components/brand";
import { NotificationBell } from "../components/chrome";
import {
  Avatar,
  BloodGroupTag,
  Button,
  Card,
  DemoNote,
  InfoBanner,
  Sheet,
  Toggle,
  SampleTag,
} from "../components/ui";
import {
  BLOOD_GROUPS,
  type BloodGroup,
  type ProfilePreferences,
  type Role,
  type UserProfile,
} from "../lib/data";
import { cn } from "../utils/cn";

const donationHistory = [
  { id: "DN-118", date: "28 Mar 2026", place: "Red Cross Blood Bank", group: "O+", units: 1, outcome: "Completed" },
  { id: "DN-104", date: "02 Dec 2025", place: "St. Mary's Hospital", group: "O+", units: 1, outcome: "Completed" },
  { id: "DN-091", date: "17 Aug 2025", place: "Rotary TTK Blood Bank", group: "O+", units: 1, outcome: "Completed" },
];

export function ProfileScreen({
  profile,
  role,
  available,
  preferences,
  notificationUnread,
  onAvailabilityChange,
  onPreferencesChange,
  onUpdateProfile,
  onOpenNotifications,
  onSwitchRole,
  onSignOut,
  onToast,
}: {
  profile: UserProfile;
  role: Role;
  available: boolean;
  preferences: ProfilePreferences;
  notificationUnread: number;
  onAvailabilityChange: (value: boolean) => void;
  onPreferencesChange: <K extends keyof ProfilePreferences>(key: K, value: ProfilePreferences[K]) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onOpenNotifications: () => void;
  onSwitchRole: () => void;
  onSignOut: () => void;
  onToast: (message: string) => void;
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [error, setError] = useState("");

  function openEdit() {
    setDraft(profile);
    setError("");
    setEditOpen(true);
  }

  function saveProfile() {
    if (!draft.name.trim() || !draft.area.trim() || !draft.email.includes("@")) {
      setError("Add a name, valid email and location to save.");
      return;
    }
    const initials = draft.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");
    onUpdateProfile({ ...draft, initials: initials || "TF" });
    setEditOpen(false);
    onToast("Demo profile updated locally. No server was contacted.");
  }

  return (
    <div className="min-h-full bg-canvas pb-6">
      <div className="border-b border-line/70 bg-white px-5 pb-4 pt-3">
        <header className="flex items-center justify-between">
          <Wordmark size={31} subtitle="Blood coordination" />
          <div className="flex items-center gap-2">
            <NotificationBell unread={notificationUnread} onClick={onOpenNotifications} />
            <SampleTag label="Demo" />
          </div>
        </header>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
              Your TECHFLOW account
            </p>
            <h1 className="mt-1 text-[21px] font-extrabold tracking-[-0.04em] text-ink">My profile</h1>
            <p className="mt-0.5 text-[9.5px] font-medium text-muted">Sample donor profile & preferences</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-[8.5px] font-extrabold text-brand-700 ring-1 ring-brand-100">
            <CircleUserRound className="h-3 w-3" />
            {role}
          </span>
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        <Card className="relative overflow-hidden p-4">
          <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-brand-50/70" />
          <div className="pointer-events-none absolute -right-4 top-3 h-20 w-20 rounded-full border border-brand-100/60" />
          <div className="relative flex items-start gap-3.5">
            <div className="relative">
              <Avatar initials={profile.initials} size={62} tint="rose" online={available} />
              <span className="absolute -bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-white px-1.5 py-0.5 text-[7.5px] font-extrabold text-brand-700 shadow-sm">
                <Droplets className="h-2 w-2" />
                {profile.bloodGroup}
              </span>
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[16px] font-extrabold tracking-[-0.025em] text-ink">{profile.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[9px] font-semibold text-muted">
                    <MapPin className="h-2.5 w-2.5 shrink-0 text-brand-500" />
                    {profile.area}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openEdit}
                  aria-label="Edit profile"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:text-ink active:scale-95"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-[8.5px] font-semibold text-muted">
                Donor since&nbsp;<span className="font-extrabold text-ink">{profile.memberSince}</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[7.5px] font-extrabold text-emerald-700">
                  <Check className="h-2 w-2" strokeWidth={3} />
                  Demo profile
                </span>
                <span className="flex items-center gap-1 rounded-full bg-canvas px-2 py-0.5 text-[7.5px] font-bold text-muted">
                  <CalendarHeart className="h-2 w-2" />
                  {profile.donations} donations
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-4 grid grid-cols-3 divide-x divide-line/80 rounded-[15px] border border-line/70 bg-canvas/50 py-2.5">
            <Stat value={String(profile.donations)} label="Donations" />
            <Stat value={String(profile.livesImpacted)} label="Lives touched" />
            <Stat value="16" suffix="days" label="To eligible" />
          </div>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                available ? "bg-emerald-50 text-emerald-600" : "bg-zinc-100 text-zinc-400",
              )}
            >
              <HeartPulse className="h-[19px] w-[19px]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-extrabold text-ink">Available to donate</p>
              <p className="mt-0.5 text-[8.5px] font-medium leading-snug text-muted">
                Show my sample donor profile to nearby matches
              </p>
            </div>
            <Toggle
              checked={available}
              onChange={(value) => {
                onAvailabilityChange(value);
                onToast(
                  value
                    ? "Availability set to on (demo only). No hospitals were notified."
                    : "Availability set to off (demo only).",
                );
              }}
              label="Available to donate"
            />
          </div>
          <div
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 text-[8px] font-bold",
              available ? "bg-emerald-50/70 text-emerald-800" : "bg-canvas text-muted",
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", available ? "bg-emerald-500" : "bg-zinc-400")} />
            {available
              ? "Sample visibility is on. Availability is not verified."
              : "Hidden from sample matches. You can update this anytime."}
          </div>
        </Card>

        <section>
          <div className="mb-2.5 flex items-end justify-between">
            <div>
              <h2 className="text-[14px] font-extrabold tracking-[-0.02em] text-ink">Your blood profile</h2>
              <p className="mt-0.5 text-[9px] font-medium text-muted">Self-reported demo information</p>
            </div>
            <button
              type="button"
              onClick={openEdit}
              className="flex items-center gap-1 text-[9px] font-extrabold text-brand-700"
            >
              Edit
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <Card className="overflow-hidden">
            <div className="flex items-center gap-3.5 bg-gradient-to-br from-brand-50/70 to-white p-4">
              <div className="relative flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br from-brand-500 to-brand-800 text-[22px] font-extrabold text-white shadow-[0_10px_20px_-12px_rgba(177,15,48,0.7)]">
                {profile.bloodGroup}
                <span className="absolute -bottom-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-white text-brand-600 shadow">
                  <Droplets className="h-3 w-3" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-muted">Your blood group</p>
                <p className="mt-1 text-[12px] font-extrabold text-ink">
                  {profile.bloodGroup} ·{" "}
                  {profile.bloodGroup === "O-"
                    ? "universal red-cell donor"
                    : profile.bloodGroup === "AB+"
                      ? "universal plasma donor"
                      : "self-reported group"}
                </p>
                <p className="mt-1 text-[8.5px] font-medium leading-relaxed text-muted">
                  Your profile is used for demo compatibility matching only.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 border-t border-line/70 p-3.5">
              <Detail label="Last donation" value={profile.lastDonation} icon={History} />
              <Detail label="Next eligible" value={profile.nextEligible} icon={CalendarHeart} />
              <Detail label="Phone" value={profile.phone} icon={Phone} />
              <Detail label="Email" value={profile.email} icon={UserRound} />
            </div>
          </Card>
        </section>

        <section>
          <div className="mb-2.5 flex items-end justify-between">
            <div>
              <h2 className="text-[14px] font-extrabold tracking-[-0.02em] text-ink">Preferences</h2>
              <p className="mt-0.5 text-[9px] font-medium text-muted">Local demo settings only</p>
            </div>
            <SlidersHorizontal className="h-3.5 w-3.5 text-muted" />
          </div>
          <Card className="divide-y divide-line/70 overflow-hidden">
            <PreferenceRow
              icon={<Siren className="h-4 w-4" />}
              tone="brand"
              title="Emergency alerts"
              body="Watch local critical requests"
              control={
                <Toggle
                  checked={preferences.emergencyAlerts}
                  onChange={(value) => onPreferencesChange("emergencyAlerts", value)}
                  label="Emergency alerts"
                />
              }
            />
            <PreferenceRow
              icon={<Heart className="h-4 w-4" />}
              tone="emerald"
              title="Nearby opportunities"
              body="Community drives and requests"
              control={
                <Toggle
                  checked={preferences.nearbyUpdates}
                  onChange={(value) => onPreferencesChange("nearbyUpdates", value)}
                  label="Nearby opportunities"
                />
              }
            />
            <PreferenceRow
              icon={<MapPin className="h-4 w-4" />}
              tone="sky"
              title="Share approximate location"
              body="Used for sample distance estimates"
              control={
                <Toggle
                  checked={preferences.shareLocation}
                  onChange={(value) => {
                    onPreferencesChange("shareLocation", value);
                    if (value) onToast("Approximate location sharing is simulated in this prototype.");
                  }}
                  label="Share approximate location"
                />
              }
            />
            <div className="px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                    <Activity className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold text-ink">Donation radius</p>
                    <p className="mt-0.5 text-[8px] font-medium text-muted">Only affects demo matching</p>
                  </div>
                </div>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[9px] font-extrabold text-brand-700">
                  {preferences.radius} km
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={5}
                value={preferences.radius}
                onChange={(event) => onPreferencesChange("radius", Number(event.target.value))}
                className="range-brand mt-3"
                style={{ "--range-progress": `${((preferences.radius - 5) / 20) * 100}%` } as React.CSSProperties}
                aria-label="Donation radius"
              />
              <div className="mt-1.5 flex justify-between text-[7.5px] font-bold text-muted/60">
                <span>5 km</span>
                <span>15 km</span>
                <span>25 km</span>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <div className="mb-2.5">
            <h2 className="text-[14px] font-extrabold tracking-[-0.02em] text-ink">Workspace & account</h2>
            <p className="mt-0.5 text-[9px] font-medium text-muted">Prototype tools and demo data</p>
          </div>
          <Card className="divide-y divide-line/70 overflow-hidden">
            <button
              type="button"
              onClick={onSwitchRole}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-canvas/70"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Repeat2 className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-extrabold text-ink">Switch role</span>
                <span className="mt-0.5 block text-[8.5px] font-medium text-muted">
                  Currently exploring as {role}
                </span>
              </span>
              <span className="flex items-center gap-1 text-[8px] font-extrabold text-muted">
                {role}
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </button>
            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-canvas/70"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-muted">
                <History className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-extrabold text-ink">Donation history</span>
                <span className="mt-0.5 block text-[8.5px] font-medium text-muted">
                  {profile.donations} recorded sample donations
                </span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-muted" />
            </button>
            <button
              type="button"
              onClick={() => setSafetyOpen(true)}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-canvas/70"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <ShieldAlert className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-extrabold text-ink">Demo data & safety</span>
                <span className="mt-0.5 block text-[8.5px] font-medium text-muted">
                  What this prototype does and doesn&apos;t do
                </span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-muted" />
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition hover:bg-brand-50/40"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <LogOut className="h-4 w-4" />
              </span>
              <span className="flex-1 text-[10.5px] font-extrabold text-brand-700">Sign out of demo</span>
              <ArrowRight className="h-3.5 w-3.5 text-brand-400" />
            </button>
          </Card>
        </section>

        <DemoNote
          text="This profile, donation history and all preferences are sample data. TECHFLOW does not verify identity or medical eligibility."
        />

        <p className="pb-2 text-center text-[8.5px] font-medium leading-relaxed text-muted/70">
          TECHFLOW v0.9 · College project prototype · Not for real emergencies
        </p>
      </div>

      <Sheet
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit demo profile"
        subtitle="Changes stay in this browser tab and are not sent anywhere."
        footer={
          <Button full size="lg" onClick={saveProfile}>
            Save demo profile
          </Button>
        }
      >
        <div className="space-y-3">
          <EditField label="Full name">
            <input
              value={draft.name}
              onChange={(event) => setDraft({ ...draft, name: event.target.value })}
              className="h-10 w-full bg-transparent px-3 text-[11.5px] font-semibold text-ink outline-none"
              placeholder="Your name"
            />
          </EditField>
          <EditField label="Email">
            <input
              value={draft.email}
              onChange={(event) => setDraft({ ...draft, email: event.target.value })}
              className="h-10 w-full bg-transparent px-3 text-[11.5px] font-semibold text-ink outline-none"
              placeholder="you@example.com"
            />
          </EditField>
          <EditField label="Phone (sample only)">
            <input
              value={draft.phone}
              onChange={(event) => setDraft({ ...draft, phone: event.target.value })}
              className="h-10 w-full bg-transparent px-3 text-[11.5px] font-semibold text-ink outline-none"
              placeholder="+91 00000 00000"
            />
          </EditField>
          <EditField label="Area, city">
            <input
              value={draft.area}
              onChange={(event) => setDraft({ ...draft, area: event.target.value })}
              className="h-10 w-full bg-transparent px-3 text-[11.5px] font-semibold text-ink outline-none"
              placeholder="Koramangala, Bengaluru"
            />
          </EditField>
          <div>
            <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.08em] text-muted">Blood group</p>
            <div className="grid grid-cols-4 gap-1.5">
              {BLOOD_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setDraft({ ...draft, bloodGroup: group as BloodGroup })}
                  className={cn(
                    "flex h-9 items-center justify-center rounded-lg border text-[11px] font-extrabold transition",
                    draft.bloodGroup === group
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-line bg-white text-ink hover:bg-canvas",
                  )}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>
          {error && <p className="text-[9.5px] font-bold text-brand-700">{error}</p>}
          <InfoBanner tone="info">
            Prototype edits are local. No identity verification, medical screening or data storage takes place.
          </InfoBanner>
        </div>
      </Sheet>

      <Sheet
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        title="Donation history"
        subtitle="Illustrative donations for this college project."
      >
        <div className="space-y-2">
          {donationHistory.map((entry) => (
            <div key={entry.id} className="flex items-center gap-3 rounded-2xl border border-line/80 p-3">
              <BloodGroupTag group={entry.group as BloodGroup} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[10.5px] font-extrabold text-ink">{entry.place}</p>
                <p className="mt-0.5 text-[8.5px] font-semibold text-muted">
                  {entry.date} · {entry.units} unit · {entry.id}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[7.5px] font-extrabold text-emerald-700">
                {entry.outcome}
              </span>
            </div>
          ))}
        </div>
        <DemoNote className="mt-3" compact text="Donation records are fictional and not medically verified." />
      </Sheet>

      <Sheet
        open={safetyOpen}
        onClose={() => setSafetyOpen(false)}
        title="About this prototype"
        subtitle="TECHFLOW is a college project — not a real medical or emergency service."
      >
        <div className="space-y-3">
          <div className="rounded-2xl bg-amber-50 p-3.5 ring-1 ring-amber-200/80">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              <p className="text-[11px] font-extrabold text-amber-900">Sample data only</p>
            </div>
            <p className="mt-1.5 text-[9.5px] font-medium leading-relaxed text-amber-900/75">
              Every request, donor, distance and inventory count shown is illustrative. Nothing has been verified with
              hospitals, donors, NGOs or blood banks.
            </p>
          </div>
          <div className="space-y-2">
            {[
              ["No real requests are created", "Submitting a request only adds a local demo entry."],
              ["No donors are contacted", "Calls and messages are simulated; no SMS or call is sent."],
              ["No inventory is reserved", "Stock and holds are fictional and may change without warning."],
              ["No medical decisions", "Never use this prototype to decide where or when to get blood."],
              ["No identity verification", "Profiles, roles and eligibility are not screened or authenticated."],
            ].map(([title, body]) => (
              <div key={title} className="flex items-start gap-2.5 rounded-xl border border-line/80 p-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <X className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <div>
                  <p className="text-[9.5px] font-extrabold text-ink">{title}</p>
                  <p className="mt-0.5 text-[8.5px] font-medium leading-relaxed text-muted">{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 ring-1 ring-emerald-100">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <p className="text-[9px] font-medium leading-relaxed text-emerald-900/80">
              For a real emergency, contact local emergency services or the hospital directly. Data in this demo stays
              in browser memory.
            </p>
          </div>
        </div>
      </Sheet>
    </div>
  );
}

function Stat({ value, label, suffix }: { value: string; label: string; suffix?: string }) {
  return (
    <div className="px-1 text-center">
      <p className="text-[16px] font-extrabold leading-none tracking-tight text-ink">
        {value}
        {suffix && <span className="ml-0.5 text-[8px] font-bold text-muted">{suffix}</span>}
      </p>
      <p className="mt-1 text-[7.5px] font-bold uppercase tracking-[0.05em] text-muted">{label}</p>
    </div>
  );
}

function Detail({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: typeof Phone;
}) {
  return (
    <div className="min-w-0 rounded-xl bg-canvas/60 px-2.5 py-2">
      <p className="flex items-center gap-1 text-[7.5px] font-bold uppercase tracking-wide text-muted">
        <Icon className="h-2.5 w-2.5" />
        {label}
      </p>
      <p className="mt-1 truncate text-[9px] font-extrabold text-ink" title={value}>
        {value}
      </p>
    </div>
  );
}

function PreferenceRow({
  icon,
  tone,
  title,
  body,
  control,
}: {
  icon: React.ReactNode;
  tone: "brand" | "emerald" | "sky";
  title: string;
  body: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
          tone === "brand" && "bg-brand-50 text-brand-600",
          tone === "emerald" && "bg-emerald-50 text-emerald-600",
          tone === "sky" && "bg-sky-50 text-sky-600",
        )}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-extrabold text-ink">{title}</p>
        <p className="mt-0.5 text-[8px] font-medium leading-snug text-muted">{body}</p>
      </div>
      {control}
    </div>
  );
}

function EditField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.08em] text-muted">{label}</p>
      <div className="rounded-xl border border-line bg-white transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
        {children}
      </div>
    </div>
  );
}

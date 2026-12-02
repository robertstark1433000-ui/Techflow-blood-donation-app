import {
  ArrowRight,
  ChevronRight,
  HeartPulse,
  LockKeyhole,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./components/brand";
import { BottomNav, NotificationsSheet, StatusBar } from "./components/chrome";
import { Toast, type ToastTone } from "./components/ui";
import {
  defaultPreferences,
  nextStatus,
  sampleNotifications,
  sampleProfile,
  sampleRequests,
  type BloodRequest,
  type Donor,
  type Notification,
  type ProfilePreferences,
  type RequestEvent,
  type Role,
  type Screen,
  type UserProfile,
} from "./lib/data";
import { DashboardScreen } from "./screens/Dashboard";
import { DonorMatchScreen } from "./screens/DonorMatch";
import { InventoryScreen } from "./screens/Inventory";
import { NewRequestScreen, type NewRequestValues } from "./screens/NewRequest";
import { ProfileScreen } from "./screens/Profile";
import { RoleSelectScreen } from "./screens/RoleSelect";
import { TrackingScreen } from "./screens/Tracking";
import { WelcomeScreen } from "./screens/Welcome";
import { cn } from "./utils/cn";

const SCREEN_DIRECTORY: { id: Screen; label: string; hint: string }[] = [
  { id: "welcome", label: "Welcome", hint: "Brand & access" },
  { id: "role", label: "Role selection", hint: "Donor · Hospital · NGO · Bank" },
  { id: "dashboard", label: "Dashboard", hint: "Requests & nearby donors" },
  { id: "new-request", label: "Blood request", hint: "Form & urgency" },
  { id: "matching", label: "Donor matching", hint: "Compatibility & distance" },
  { id: "inventory", label: "Blood inventory", hint: "Groups & units" },
  { id: "tracking", label: "Request tracking", hint: "Pending → fulfilled" },
  { id: "profile", label: "Profile", hint: "Preferences & safety" },
];

const NAV_SCREENS: Screen[] = ["dashboard", "tracking", "inventory", "profile"];

interface ToastState {
  id: number;
  message: string;
  tone: ToastTone;
}

const EVENT_COPY: Record<string, { label: string; note: string }> = {
  Accepted: {
    label: "Request accepted",
    note: "Demo coordinator accepted this sample request.",
  },
  "Donor Contacted": {
    label: "Donor contacted",
    note: "Simulated contact with a compatible sample donor.",
  },
  Fulfilled: {
    label: "Request fulfilled",
    note: "Sample units marked as arranged. No transfusion was coordinated.",
  },
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [role, setRole] = useState<Role>("Donor");
  const [roleSwitching, setRoleSwitching] = useState(false);
  const [requests, setRequests] = useState<BloodRequest[]>(sampleRequests);
  const [activeRequestId, setActiveRequestId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>(sampleNotifications);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [contactedByRequest, setContactedByRequest] = useState<Record<string, string[]>>({});
  const [profile, setProfile] = useState<UserProfile>(sampleProfile);
  const [available, setAvailable] = useState(true);
  const [preferences, setPreferences] = useState<ProfilePreferences>(defaultPreferences);
  const [toast, setToast] = useState<ToastState | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeRequest = requests.find((request) => request.id === activeRequestId) ?? requests[0];
  const unreadCount = notifications.filter((notification) => !notification.read).length;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [screen]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function showToast(message: string, tone: ToastTone = "success") {
    setToast({ id: Date.now(), message, tone });
  }

  function navigate(next: Screen) {
    setToast(null);
    setScreen(next);
    setNotificationsOpen(false);
  }

  function openRequest(screenName: Screen) {
    setRoleSwitching(false);
    if (screenName === "matching") {
      const preferred = requests.find((request) => request.status !== "Fulfilled") ?? requests[0];
      setActiveRequestId(preferred.id);
    }
    navigate(screenName);
  }

  function handleRoleContinue(nextRole: Role) {
    setRole(nextRole);
    setRoleSwitching(false);
    navigate("dashboard");
    showToast(`${nextRole} workspace preview loaded. This is sample data only.`, "info");
  }

  function handleNewRequest(values: NewRequestValues) {
    const numericIds = requests
      .map((request) => Number(request.id.replace("TF-", "")))
      .filter((value) => Number.isFinite(value));
    const nextId = `TF-${Math.max(2041, ...numericIds) + 1}`;
    const now = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const timeline: RequestEvent[] = [
      {
        status: "Pending",
        label: "Sample request created",
        time: now,
        note: "Local demo only. No hospital, blood bank or donor was alerted.",
      },
    ];
    const newRequest: BloodRequest = {
      id: nextId,
      group: values.group,
      units: values.units,
      hospital: values.hospital,
      area: values.area,
      city: "Bengaluru",
      distance: "1.4 km",
      urgency: values.urgency,
      neededBy: values.neededBy,
      postedAt: "Just now",
      status: "Pending",
      patient: values.patient,
      requester: values.requester,
      contact: "+91 98•• ••000",
      notes: values.notes,
      timeline,
    };

    setRequests((current) => [newRequest, ...current]);
    setActiveRequestId(newRequest.id);
    setHighlightedId(newRequest.id);
    navigate("tracking");
    showToast(`Sample request ${nextId} created. No real alerts were sent.`, "info");
  }

  function handleOpenMatch(request: BloodRequest) {
    setActiveRequestId(request.id);
    navigate("matching");
  }

  function handleContactDonor(donor: Donor) {
    if (!activeRequest) return;
    const requestId = activeRequest.id;

    setContactedByRequest((current) => {
      const existing = current[requestId] ?? [];
      if (existing.includes(donor.id)) return current;
      return { ...current, [requestId]: [...existing, donor.id] };
    });

    setRequests((current) =>
      current.map((request) => {
        if (request.id !== requestId || request.status === "Fulfilled") return request;
        const alreadyLogged = request.timeline.some(
          (event) => event.label === `${donor.name} contacted`,
        );
        if (alreadyLogged) return request;
        const advanced = nextStatus(request.status) === "Fulfilled" ? "Donor Contacted" : request.status;
        const status = advanced === "Pending" || advanced === "Accepted" ? "Donor Contacted" : advanced;
        return {
          ...request,
          status,
          timeline: [
            ...request.timeline,
            {
              status: "Donor Contacted",
              label: `${donor.name} contacted`,
              time: "Just now",
              note: "Simulated contact — no call, message or personal data was shared.",
            },
          ],
        };
      }),
    );
  }

  function handleAdvanceStatus(requestId: string) {
    setRequests((current) =>
      current.map((request) => {
        if (request.id !== requestId || request.status === "Fulfilled") return request;
        const upcoming = nextStatus(request.status);
        const copy = EVENT_COPY[upcoming];
        return {
          ...request,
          status: upcoming,
          timeline: [
            ...request.timeline,
            {
              status: upcoming,
              label: copy.label,
              time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
              note: copy.note,
            },
          ],
        };
      }),
    );
    const request = requests.find((item) => item.id === requestId);
    const upcoming = request ? nextStatus(request.status) : "Pending";
    showToast(
      upcoming === "Fulfilled"
        ? `Sample request ${requestId} marked as fulfilled. No real units were arranged.`
        : `Demo status updated to “${upcoming}”. No real update was shared.`,
      upcoming === "Fulfilled" ? "success" : "info",
    );
  }

  function markAllNotificationsRead() {
    setNotifications((current) => current.map((notification) => ({ ...notification, read: true })));
    showToast("All demo notifications marked as read.");
  }

  function handleNotificationSelect(notification: Notification) {
    setNotifications((current) =>
      current.map((item) => (item.id === notification.id ? { ...item, read: true } : item)),
    );
    setNotificationsOpen(false);

    if (notification.type === "request") {
      const critical = requests.find((request) => request.id === "TF-2038") ?? activeRequest;
      if (critical) {
        setActiveRequestId(critical.id);
        navigate("matching");
      }
      return;
    }
    if (notification.type === "donation") {
      navigate("tracking");
      return;
    }
    if (notification.type === "drive") {
      navigate("inventory");
      showToast("Sample blood drive details are illustrative only.", "info");
      return;
    }
    navigate("profile");
  }

  function handleSignOut() {
    setRoleSwitching(false);
    navigate("welcome");
    showToast("Signed out of the demo. No account data was stored.", "info");
  }

  const screenContent = (() => {
    switch (screen) {
      case "welcome":
        return (
          <WelcomeScreen
            onSignUp={() => {
              setRoleSwitching(false);
              navigate("role");
            }}
            onLogin={() => {
              setRole("Donor");
              navigate("dashboard");
              showToast("Signed in with the sample donor account.");
            }}
          />
        );
      case "role":
        return (
          <RoleSelectScreen
            initialRole={roleSwitching ? role : null}
            switching={roleSwitching}
            onBack={() => navigate(roleSwitching ? "profile" : "welcome")}
            onContinue={handleRoleContinue}
          />
        );
      case "dashboard":
        return (
          <DashboardScreen
            role={role}
            profile={profile}
            requests={requests}
            notifications={notifications}
            unreadCount={unreadCount}
            available={available}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onNavigate={(next) => {
              if (next === "matching") {
                openRequest("matching");
              } else {
                navigate(next);
              }
            }}
            onOpenMatch={handleOpenMatch}
            onOpenProfile={() => navigate("profile")}
          />
        );
      case "new-request":
        return (
          <NewRequestScreen
            onBack={() => navigate("dashboard")}
            onSubmit={handleNewRequest}
            onToast={showToast}
          />
        );
      case "matching":
        return (
          <DonorMatchScreen
            request={activeRequest}
            contactedDonorIds={contactedByRequest[activeRequest.id] ?? []}
            onBack={() => navigate("dashboard")}
            onContactDonor={handleContactDonor}
            onViewTracking={() => navigate("tracking")}
            onOpenInventory={() => navigate("inventory")}
            onToast={showToast}
          />
        );
      case "inventory":
        return (
          <InventoryScreen
            unreadCount={unreadCount}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onOpenProfile={() => navigate("profile")}
            onToast={showToast}
          />
        );
      case "tracking":
        return (
          <TrackingScreen
            requests={requests}
            profile={profile}
            notifications={notifications}
            unreadCount={unreadCount}
            highlightedId={highlightedId}
            onNewRequest={() => navigate("new-request")}
            onOpenMatch={handleOpenMatch}
            onAdvanceStatus={handleAdvanceStatus}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onOpenProfile={() => navigate("profile")}
            onOpenInventory={() => navigate("inventory")}
          />
        );
      case "profile":
        return (
          <ProfileScreen
            profile={profile}
            role={role}
            available={available}
            preferences={preferences}
            notificationUnread={unreadCount}
            onAvailabilityChange={setAvailable}
            onPreferencesChange={(key, value) =>
              setPreferences((current) => ({ ...current, [key]: value }))
            }
            onUpdateProfile={(nextProfile) => setProfile(nextProfile)}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onSwitchRole={() => {
              setRoleSwitching(true);
              navigate("role");
            }}
            onSignOut={handleSignOut}
            onToast={showToast}
          />
        );
      default:
        return null;
    }
  })();



  return (
    <div className="showcase-bg min-h-[100dvh] w-full lg:flex lg:h-[100dvh] lg:min-h-0 lg:items-center lg:justify-center lg:overflow-hidden lg:px-6 lg:py-5 xl:px-10">
      <div className="mx-auto flex w-full max-w-[1220px] flex-col items-center justify-center gap-10 lg:h-full lg:min-h-0 lg:flex-row lg:items-center lg:gap-8 xl:gap-16">
        {/* Presentation context — desktop only */}
        <aside className="no-scrollbar hidden w-[350px] shrink-0 flex-col lg:flex lg:max-h-full lg:overflow-y-auto lg:py-1 lg:pr-1 xl:w-[410px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LogoMark size={44} />
              <div>
                <p className="text-[20px] font-extrabold leading-none tracking-[0.04em] text-ink">TECHFLOW</p>
                <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-muted/70">
                  Blood coordination
                </p>
              </div>
            </div>
            <span className="rounded-full border border-brand-200 bg-white/70 px-2.5 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-brand-700">
              Android prototype
            </span>
          </div>

          <div className="mt-7">
            <h1 className="text-balance text-[38px] font-extrabold leading-[1.08] tracking-[-0.045em] text-ink xl:text-[44px]">
              Urgent requests.
              <br />
              <span className="text-brand-600">Coordinated action.</span>
            </h1>
            <p className="mt-4 max-w-[360px] text-[12.5px] font-medium leading-[1.7] text-muted">
              A mobile concept connecting donors, hospitals, NGOs and blood banks around a single request journey —
              from the first alert to the final drop.
            </p>
          </div>

          <div className="mt-7 flex items-center gap-2">
            <span className="flex -space-x-2">
              {["IR", "KS", "AM"].map((initials, index) => (
                <span
                  key={initials}
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f3f1ef] text-[8px] font-extrabold",
                    index === 0
                      ? "bg-brand-100 text-brand-700"
                      : index === 1
                        ? "bg-slate-200 text-slate-700"
                        : "bg-amber-100 text-amber-700",
                  )}
                >
                  {initials}
                </span>
              ))}
            </span>
            <p className="text-[10px] font-semibold text-muted">
              Four roles. One shared workflow. <span className="font-extrabold text-ink">8 interactive screens.</span>
            </p>
          </div>

          <div className="my-5 h-px bg-ink/10" />

          <div className="flex items-center justify-between">
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-muted/70">
              Screen directory
            </p>
            <p className="flex items-center gap-1 text-[8.5px] font-bold text-muted/70">
              <Sparkles className="h-2.5 w-2.5 text-brand-500" />
              Click to explore
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {SCREEN_DIRECTORY.map((item, index) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openRequest(item.id)}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition",
                    active
                      ? "border-brand-200 bg-white shadow-[0_4px_16px_-10px_rgba(177,15,48,0.35)]"
                      : "border-transparent bg-white/35 hover:border-ink/10 hover:bg-white/70",
                  )}
                >
                  <span
                    className={cn(
                      "text-[8px] font-extrabold tabular-nums",
                      active ? "text-brand-600" : "text-muted/50",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[10.5px] font-extrabold tracking-tight text-ink">
                      {item.label}
                    </span>
                    <span className="mt-0.5 hidden truncate text-[7.5px] font-medium text-muted/70 xl:block">
                      {item.hint}
                    </span>
                  </span>
                  {active ? (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  ) : (
                    <ChevronRight className="h-3 w-3 shrink-0 text-muted/25 transition group-hover:text-muted/60" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-[18px] border border-amber-200/80 bg-amber-50/75 p-3.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-amber-600 shadow-sm">
                <ShieldAlert className="h-3.5 w-3.5" />
              </span>
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.06em] text-amber-900">
                Demonstration only · sample data
              </p>
            </div>
            <p className="mt-2 text-[10px] font-medium leading-[1.6] text-amber-900/75">
              Requests, donor availability, distances and blood bank stock are unverified examples. This college
              prototype is not a real medical, emergency or donor-verification service.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 border-t border-amber-200/70 pt-2 text-[8px] font-bold text-amber-900/55">
              <LockKeyhole className="h-2.5 w-2.5" />
              No real alerts, calls, messages or reservations
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[8.5px] font-semibold text-muted/60">
            <span className="flex items-center gap-1.5">
              <HeartPulse className="h-3 w-3 text-brand-500" />
              Built for coordinated care
            </span>
            <span>College prototype · 2026</span>
          </div>
        </aside>

        {/* Mobile app */}
        <div className="relative flex w-full flex-col items-center gap-2.5 lg:h-full lg:w-auto lg:justify-center">
          <div className="pointer-events-none absolute -inset-10 -z-10 hidden rounded-[60px] bg-[radial-gradient(closest-side,rgba(216,21,57,0.12),transparent)] lg:block" />
          <div className="relative h-[100dvh] w-full overflow-hidden bg-white shadow-2xl max-lg:rounded-none lg:h-[calc(100dvh-96px)] lg:max-h-[842px] lg:min-h-[560px] lg:w-[394px] lg:rounded-[44px] lg:border-[7px] lg:border-[#1b1a1e] lg:shadow-[0_40px_90px_-32px_rgba(55,24,31,0.5),0_2px_0_rgba(255,255,255,0.65)_inset]">
            <div className="relative flex h-full w-full flex-col overflow-hidden bg-white lg:rounded-[37px]">
              <StatusBar />

              <main ref={scrollRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain no-scrollbar">
                <div key={screen} className="animate-screen min-h-full">
                  {screenContent}
                </div>
              </main>

              {NAV_SCREENS.includes(screen) && (
                <BottomNav
                  active={screen}
                  onNavigate={(next) => navigate(next)}
                  onNewRequest={() => navigate("new-request")}
                />
              )}

              <div id="phone-overlay" className="pointer-events-none absolute inset-0 z-[60]" />
            </div>
          </div>

          <p className="hidden items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-muted/60 lg:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Interactive prototype · sample data only
            <ArrowRight className="h-2.5 w-2.5" />
          </p>
        </div>
      </div>

      <NotificationsSheet
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={markAllNotificationsRead}
        onSelect={handleNotificationSelect}
      />

      {toast && (
        <Toast key={toast.id} message={toast.message} tone={toast.tone} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

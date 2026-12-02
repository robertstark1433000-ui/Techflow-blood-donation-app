import {
  BatteryMedium,
  Bell,
  CalendarHeart,
  CircleHelp,
  ClipboardList,
  Heart,
  Home,
  Info,
  Package,
  Plus,
  Signal,
  Siren,
  User,
  Wifi,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Notification, Screen } from "../lib/data";
import { cn } from "../utils/cn";
import { Button, DemoNote, Sheet } from "./ui";

export function StatusBar() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
  );

  useEffect(() => {
    const timer = window.setInterval(
      () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })),
      30000,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative z-30 flex h-[36px] shrink-0 select-none items-center justify-between bg-white px-5 text-ink">
      <p className="w-16 text-[11px] font-bold tracking-tight">{time}</p>
      <span className="absolute left-1/2 top-1/2 h-[17px] w-[17px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink">
        <span className="absolute inset-[5px] rounded-full bg-[#252329]" />
      </span>
      <div className="flex items-center gap-[5px]">
        <Signal className="h-3 w-3" strokeWidth={2.5} />
        <Wifi className="h-[13px] w-[13px]" strokeWidth={2.5} />
        <BatteryMedium className="h-[15px] w-[15px]" strokeWidth={2.3} />
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { id: "dashboard" as Screen, label: "Home", icon: Home },
  { id: "tracking" as Screen, label: "Requests", icon: ClipboardList },
  { id: "inventory" as Screen, label: "Inventory", icon: Package },
  { id: "profile" as Screen, label: "Profile", icon: User },
];

export function BottomNav({
  active,
  onNavigate,
  onNewRequest,
}: {
  active: Screen;
  onNavigate: (screen: Screen) => void;
  onNewRequest: () => void;
}) {
  return (
    <nav className="relative z-30 shrink-0 border-t border-line/80 bg-white/95 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-18px_rgba(25,24,28,0.25)] backdrop-blur-xl">
      <div className="grid grid-cols-5 items-center px-2">
        {NAV_ITEMS.slice(0, 2).map((item) => (
          <NavButton
            key={item.id}
            item={item}
            active={active === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onNewRequest}
            aria-label="Create blood request"
            className="-mt-7 flex h-[54px] w-[54px] items-center justify-center rounded-full border-[4px] border-white bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_22px_-8px_rgba(177,15,48,0.7)] transition hover:scale-105 active:scale-95"
          >
            <Plus className="h-6 w-6" strokeWidth={2.6} />
          </button>
        </div>
        {NAV_ITEMS.slice(2).map((item) => (
          <NavButton
            key={item.id}
            item={item}
            active={active === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>
    </nav>
  );
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: (typeof NAV_ITEMS)[number];
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className="group flex h-[48px] flex-col items-center justify-center gap-1 rounded-xl transition active:scale-95"
    >
      <span
        className={cn(
          "relative flex h-6 w-9 items-center justify-center rounded-full transition-colors",
          active ? "bg-brand-50 text-brand-700" : "text-zinc-400 group-hover:text-ink",
        )}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.5 : 2} />
        {active && <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-brand-600" />}
      </span>
      <span
        className={cn(
          "text-[8.5px] font-bold leading-none tracking-tight",
          active ? "text-brand-700" : "text-zinc-400",
        )}
      >
        {item.label}
      </span>
    </button>
  );
}

export const notificationIcons = {
  request: Siren,
  donation: Heart,
  drive: CalendarHeart,
  system: Info,
};

export function NotificationsSheet({
  open,
  onClose,
  notifications,
  onMarkAllRead,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAllRead: () => void;
  onSelect: (notification: Notification) => void;
}) {
  const unread = notifications.filter((notification) => !notification.read).length;

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Notifications"
      subtitle={unread > 0 ? `${unread} unread · demo alerts only` : "You're all caught up"}
    >
      <div className="space-y-2">
        {notifications.map((notification) => {
          const Icon = notificationIcons[notification.type];
          return (
            <button
              type="button"
              key={notification.id}
              onClick={() => onSelect(notification)}
              className={cn(
                "flex w-full items-start gap-3 rounded-[16px] border px-3 py-3 text-left transition hover:border-line",
                notification.read
                  ? "border-line/70 bg-white"
                  : "border-brand-100/80 bg-brand-50/45",
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  notification.type === "request" && "bg-brand-100 text-brand-700",
                  notification.type === "donation" && "bg-emerald-100 text-emerald-700",
                  notification.type === "drive" && "bg-violet-100 text-violet-700",
                  notification.type === "system" && "bg-zinc-100 text-zinc-600",
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="flex-1 text-[11px] font-extrabold leading-snug text-ink">
                    {notification.title}
                  </span>
                  {!notification.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />}
                </span>
                <span className="mt-0.5 block text-[10px] font-medium leading-relaxed text-muted">
                  {notification.body}
                </span>
                <span className="mt-1 block text-[8.5px] font-bold uppercase tracking-wide text-muted/60">
                  {notification.time}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <DemoNote className="mt-4" text="Demo notifications are illustrative. No real alerts are sent." />

      <div className="mt-3 flex gap-2">
        <Button variant="secondary" full size="sm" onClick={onMarkAllRead} disabled={unread === 0}>
          Mark all as read
        </Button>
        <Button size="sm" full onClick={onClose}>
          Done
        </Button>
      </div>
    </Sheet>
  );
}

export function AvailabilityDot({ available }: { available: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2 py-1 text-[8.5px] font-extrabold text-ink shadow-sm ring-1 ring-line">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          available ? "bg-emerald-500" : "bg-zinc-400",
        )}
      />
      {available ? "Available" : "Unavailable"}
    </span>
  );
}

export function NotificationBell({
  unread,
  onClick,
}: {
  unread: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:bg-canvas active:scale-95"
    >
      <Bell className="h-4 w-4" strokeWidth={2.1} />
      {unread > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-[15px] min-w-[15px] items-center justify-center rounded-full border-2 border-white bg-brand-600 px-0.5 text-[7.5px] font-extrabold text-white">
          {unread}
        </span>
      )}
    </button>
  );
}

export function PrototypeBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-white/80 px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-muted",
        className,
      )}
    >
      <CircleHelp className="h-2.5 w-2.5" />
      College prototype
    </span>
  );
}

import {
  AlertTriangle,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Droplets,
  Package,
  Plus,
  ShieldAlert,
  TrendingDown,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Wordmark } from "../components/brand";
import { NotificationBell } from "../components/chrome";
import {
  Button,
  Card,
  DemoNote,
  InfoBanner,
  SampleTag,
  SectionHeader,
  Sheet,
  StockPill,
  UnitStepper,
} from "../components/ui";
import {
  BLOOD_GROUPS,
  sampleBanks,
  stockStatus,
  type BloodGroup,
  type Bank,
} from "../lib/data";
import { cn } from "../utils/cn";

type StockFilter = "All" | "Low stock" | "Critical";

function barColor(units: number) {
  const status = stockStatus(units);
  if (status === "Critical") return "bg-brand-500";
  if (status === "Low") return "bg-amber-400";
  return "bg-emerald-500";
}

export function InventoryScreen({
  unreadCount,
  onOpenNotifications,
  onOpenProfile,
  onToast,
}: {
  unreadCount: number;
  onOpenNotifications: () => void;
  onOpenProfile: () => void;
  onToast: (message: string) => void;
}) {
  const [bankId, setBankId] = useState(sampleBanks[0].id);
  const [filter, setFilter] = useState<StockFilter>("All");
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup | null>(null);
  const [reserveUnits, setReserveUnits] = useState(1);

  const bank = sampleBanks.find((item) => item.id === bankId) ?? sampleBanks[0];
  const totalUnits = BLOOD_GROUPS.reduce((sum, group) => sum + bank.stock[group], 0);
  const lowGroups = BLOOD_GROUPS.filter((group) => bank.stock[group] <= 7);
  const criticalGroups = BLOOD_GROUPS.filter((group) => bank.stock[group] <= 3);
  const rarest = [...BLOOD_GROUPS].sort((a, b) => bank.stock[a] - bank.stock[b])[0];
  const rarestUnits = bank.stock[rarest];

  const visibleGroups = useMemo(() => {
    if (filter === "Low stock") return BLOOD_GROUPS.filter((group) => bank.stock[group] <= 7);
    if (filter === "Critical") return BLOOD_GROUPS.filter((group) => bank.stock[group] <= 3);
    return [...BLOOD_GROUPS];
  }, [filter, bank]);

  const selectedStock = selectedGroup ? bank.stock[selectedGroup] : 0;

  function openGroup(group: BloodGroup) {
    setSelectedGroup(group);
    setReserveUnits(bank.stock[group] > 0 ? 1 : 0);
  }

  function confirmReserve() {
    if (!selectedGroup || reserveUnits <= 0) return;
    onToast(
      `Demo hold placed for ${reserveUnits} × ${selectedGroup} at ${bank.name}. No real units are reserved.`,
    );
    setSelectedGroup(null);
  }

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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-[10px] font-extrabold text-white transition active:scale-95"
            >
              AM
            </button>
          </div>
        </header>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-brand-600">
              Blood bank workspace
            </p>
            <h1 className="mt-1 text-[21px] font-extrabold tracking-[-0.04em] text-ink">Blood inventory</h1>
            <p className="mt-0.5 text-[9.5px] font-medium text-muted">Live-style sample stock overview</p>
          </div>
          <SampleTag label="Not live" />
        </div>
      </div>

      <div className="space-y-4 px-4 pt-4">
        <div className="relative rounded-[20px] border border-line/80 bg-white p-3.5 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Building2 className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <label htmlFor="bank-select" className="text-[8px] font-extrabold uppercase tracking-[0.12em] text-muted">
                Viewing inventory at
              </label>
              <div className="relative mt-0.5">
                <select
                  id="bank-select"
                  value={bankId}
                  onChange={(event) => {
                    setBankId(event.target.value);
                    setSelectedGroup(null);
                    setFilter("All");
                    const next = sampleBanks.find((item) => item.id === event.target.value);
                    if (next) onToast(`Switched to ${next.name} (sample inventory).`);
                  }}
                  className="w-full cursor-pointer appearance-none truncate bg-transparent pr-6 text-[12px] font-extrabold text-ink outline-none"
                >
                  {sampleBanks.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              </div>
              <p className="mt-0.5 text-[8.5px] font-semibold text-muted">
                {bank.area} · {bank.distance} · {bank.updated}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[22px] bg-gradient-to-br from-ink to-[#2b282d] p-4 text-white shadow-[0_16px_32px_-22px_rgba(25,24,28,0.9)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/55">
                Total available
              </p>
              <div className="mt-1.5 flex items-end gap-1.5">
                <span className="text-[36px] font-extrabold leading-none tracking-[-0.06em]">{totalUnits}</span>
                <span className="pb-1 text-[10px] font-bold text-white/60">units</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[8px] font-bold text-white/75 ring-1 ring-white/10">
              <Clock3 className="h-2.5 w-2.5" />
              Demo stock
            </span>
          </div>

          <div className="mt-3.5 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="flex h-full gap-[2px]">
              {BLOOD_GROUPS.map((group) => (
                <span
                  key={group}
                  className={cn("h-full rounded-[1px]", barColor(bank.stock[group]))}
                  style={{ width: `${Math.max(4, (bank.stock[group] / Math.max(totalUnits, 1)) * 100)}%`, opacity: 0.9 }}
                />
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-white/[0.07] px-2 py-2 ring-1 ring-white/10">
              <p className="text-[15px] font-extrabold leading-none">{lowGroups.length}</p>
              <p className="mt-1 text-[7px] font-bold uppercase tracking-wide text-white/50">Low groups</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] px-2 py-2 ring-1 ring-white/10">
              <p className="text-[15px] font-extrabold leading-none">{criticalGroups.length}</p>
              <p className="mt-1 text-[7px] font-bold uppercase tracking-wide text-white/50">Critical</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] px-2 py-2 ring-1 ring-white/10">
              <p className="text-[15px] font-extrabold leading-none">{bank.expiring.length}</p>
              <p className="mt-1 text-[7px] font-bold uppercase tracking-wide text-white/50">Expiring</p>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-brand-100 bg-brand-50/70 p-3">
          <div className="flex items-start gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-extrabold text-brand-900">
                {rarest} stock is {rarestUnits === 0 ? "empty" : "critically low"}
              </p>
              <p className="mt-0.5 text-[9px] font-medium leading-relaxed text-brand-900/65">
                {rarestUnits} {rarestUnits === 1 ? "unit" : "units"} left in this sample inventory.
                {criticalGroups.includes("O-") && " O− is important for emergency care."}
              </p>
            </div>
            <Button
              size="sm"
              className="h-7 shrink-0 rounded-full px-2.5 text-[8.5px]"
              onClick={() => onToast("Sample low-stock alert acknowledged. No donors were notified.")}
            >
              Alert
            </Button>
          </div>
        </div>

        <DemoNote
          compact
          text="Inventory figures are fictional and not verified. Do not use to make medical decisions."
        />

        <section>
          <SectionHeader
            title="Available blood groups"
            subtitle="Units available at this sample bank"
            action="8 groups"
          />

          <div className="mt-3 flex gap-2">
            {(["All", "Low stock", "Critical"] as StockFilter[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={cn(
                  "h-7 rounded-full border px-3 text-[9px] font-bold transition",
                  filter === option
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-muted hover:border-zinc-300 hover:text-ink",
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {visibleGroups.map((group) => {
              const units = bank.stock[group];
              const status = stockStatus(units);
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => openGroup(group)}
                  className="group rounded-[18px] border border-line/80 bg-white p-3 text-left shadow-card transition hover:border-zinc-300 active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-extrabold",
                          status === "Critical" && "bg-brand-50 text-brand-700",
                          status === "Low" && "bg-amber-50 text-amber-700",
                          status === "Healthy" && "bg-emerald-50 text-emerald-700",
                        )}
                      >
                        {group}
                      </span>
                    </span>
                    <StockPill units={units} />
                  </div>

                  <div className="mt-3 flex items-end justify-between">
                    <p>
                      <span className="text-[24px] font-extrabold leading-none tracking-[-0.05em] text-ink">{units}</span>
                      <span className="ml-1 text-[8.5px] font-bold text-muted">units</span>
                    </p>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-canvas text-muted transition group-hover:bg-brand-50 group-hover:text-brand-700">
                      <Plus className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-canvas">
                    <div
                      className={cn("h-full rounded-full transition-all", barColor(units))}
                      style={{ width: `${Math.min(100, (units / 40) * 100)}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {visibleGroups.length === 0 && (
            <Card className="mt-3 px-4 py-6 text-center">
              <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-500" />
              <p className="mt-2 text-[11px] font-extrabold text-ink">No groups in this filter</p>
              <p className="mt-1 text-[9.5px] text-muted">Switch to all stock to see the sample inventory.</p>
            </Card>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 px-1">
            {[
              ["Healthy", "bg-emerald-500", "8+ units"],
              ["Low", "bg-amber-400", "4–7 units"],
              ["Critical", "bg-brand-500", "0–3 units"],
            ].map(([label, color, range]) => (
              <span key={label} className="flex items-center gap-1 text-[7.5px] font-bold text-muted">
                <span className={cn("h-1.5 w-1.5 rounded-full", color)} />
                {label} <span className="font-medium text-muted/60">({range})</span>
              </span>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            title="Expiring soon"
            subtitle={`${bank.expiring.length} sample batches within 7 days`}
            action="Schedule drive"
            onAction={() =>
              onToast("Demo donation drive drafted for Saturday. This is only a prototype action.")
            }
          />
          <Card className="mt-3 divide-y divide-line/70 overflow-hidden">
            {bank.expiring.map((batch) => (
              <div key={`${batch.group}-${batch.date}`} className="flex items-center gap-3 px-3.5 py-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-[10px] font-extrabold text-brand-700">
                  {batch.group}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold text-ink">
                    {batch.units} {batch.units === 1 ? "unit" : "units"} available
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[8.5px] font-semibold text-muted">
                    <CalendarClock className="h-2.5 w-2.5" />
                    Expires {batch.date}
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[7.5px] font-extrabold uppercase tracking-wide text-amber-700">
                  Sample
                </span>
              </div>
            ))}
            {bank.expiring.length === 0 && (
              <p className="px-4 py-5 text-center text-[10px] font-semibold text-muted">
                No sample batches expiring soon.
              </p>
            )}
          </Card>
        </section>

        <section>
          <SectionHeader title="Supply notes" subtitle="Prototype inventory observations" />
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-[18px] border border-line/80 bg-white p-3 shadow-card">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <TrendingDown className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 text-[10px] font-extrabold text-ink">{rarest} most constrained</p>
              <p className="mt-0.5 text-[8.5px] font-medium leading-relaxed text-muted">
                Lowest stock in this demo dataset ({rarestUnits} units).
              </p>
            </div>
            <div className="rounded-[18px] border border-line/80 bg-white p-3 shadow-card">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                <Droplets className="h-3.5 w-3.5" />
              </span>
              <p className="mt-2 text-[10px] font-extrabold text-ink">4 units expiring</p>
              <p className="mt-0.5 text-[8.5px] font-medium leading-relaxed text-muted">
                Schedule a sample donation drive to refresh stock.
              </p>
            </div>
          </div>
        </section>

        <InfoBanner tone="info">
          To update stock, a real blood bank would verify incoming units. This prototype has no verification or
          storage step.
        </InfoBanner>

        <p className="pb-2 text-center text-[8.5px] font-medium leading-relaxed text-muted/70">
          TECHFLOW college project · sample inventory, not a live blood bank feed
        </p>
      </div>

      <Sheet
        open={Boolean(selectedGroup)}
        onClose={() => setSelectedGroup(null)}
        title={selectedGroup ? `${selectedGroup} stock` : "Stock"}
        subtitle={selectedGroup ? `${bank.name} · sample data, not verified` : undefined}
        footer={
          <Button full size="lg" onClick={confirmReserve} disabled={selectedStock === 0 || reserveUnits === 0}>
            {selectedStock === 0 ? "No demo units available" : "Reserve demo units"}
          </Button>
        }
      >
        {selectedGroup && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between rounded-2xl border border-line/80 bg-canvas/60 p-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[17px] font-extrabold text-brand-700 shadow-sm ring-1 ring-line">
                  {selectedGroup}
                </span>
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wide text-muted">Available here</p>
                  <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-tight text-ink">
                    {selectedStock} <span className="text-[10px] font-bold text-muted">units</span>
                  </p>
                </div>
              </div>
              <StockPill units={selectedStock} />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-line/80 p-3">
              <div>
                <p className="text-[10.5px] font-extrabold text-ink">Units to hold</p>
                <p className="mt-0.5 text-[8.5px] font-medium text-muted">
                  Max {selectedStock} demo {selectedStock === 1 ? "unit" : "units"}
                </p>
              </div>
              <UnitStepper
                value={reserveUnits}
                onChange={(value) => setReserveUnits(Math.min(value, Math.max(selectedStock, 1)))}
              />
            </div>

            <div className="space-y-2 rounded-xl border border-line/80 p-3">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-muted">Collection centre</span>
                <span className="text-[9.5px] font-extrabold text-ink">{bank.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-muted">Distance</span>
                <span className="text-[9.5px] font-extrabold text-ink">{bank.distance}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-muted">Inventory update</span>
                <span className="text-[9.5px] font-extrabold text-ink">{bank.updated.replace("Updated ", "")}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-[9px] font-medium leading-relaxed text-brand-900">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
              Reserving here is simulated. No unit is held, no blood bank is notified, and this is not a real medical
              supply service.
            </div>

            <div className="flex items-center gap-2 text-[8.5px] font-medium text-muted">
              <Package className="h-3 w-3" />
              Sample inventory managed by {bank.name}
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
}

export type { Bank };

import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Check,
  Clock3,
  Droplets,
  MapPin,
  MessageSquare,
  Navigation,
  Package,
  Phone,
  ShieldAlert,
  ThumbsUp,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "../components/ui";
import {
  Avatar,
  BloodGroupTag,
  Button,
  Card,
  DemoNote,
  InfoBanner,
  SampleTag,
  Sheet,
  StatusPill,
  UrgencyPill,
} from "../components/ui";
import {
  compatibleDonorsFor,
  DONOR_COMPATIBILITY,
  type BloodRequest,
  type Donor,
} from "../lib/data";
import { cn } from "../utils/cn";

type MatchFilter = "All" | "Available now" | "Within 3 km";

export function DonorMatchScreen({
  request,
  contactedDonorIds,
  onBack,
  onContactDonor,
  onViewTracking,
  onOpenInventory,
  onToast,
}: {
  request: BloodRequest;
  contactedDonorIds: string[];
  onBack: () => void;
  onContactDonor: (donor: Donor) => void;
  onViewTracking: () => void;
  onOpenInventory: () => void;
  onToast: (message: string) => void;
}) {
  const [filter, setFilter] = useState<MatchFilter>("All");
  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);
  const [sortNearest, setSortNearest] = useState(true);

  const compatible = useMemo(() => compatibleDonorsFor(request.group), [request.group]);
  const donors = useMemo(() => {
    let list = [...compatible];
    if (filter === "Available now") list = list.filter((donor) => donor.availability === "Available now");
    if (filter === "Within 3 km") list = list.filter((donor) => donor.distanceValue <= 3);
    list.sort((a, b) =>
      sortNearest ? a.distanceValue - b.distanceValue : b.responseRate - a.responseRate,
    );
    return list;
  }, [compatible, filter, sortNearest]);

  const availableNow = compatible.filter((donor) => donor.availability === "Available now").length;
  const within3 = compatible.filter((donor) => donor.distanceValue <= 3).length;

  function confirmContact(mode: "call" | "message") {
    if (!selectedDonor) return;
    onContactDonor(selectedDonor);
    onToast(
      mode === "call"
        ? `Simulated call logged with ${selectedDonor.name}. No call was placed.`
        : `Simulated message queued for ${selectedDonor.name}. Nothing was sent.`,
    );
    setSelectedDonor(null);
  }

  return (
    <div className="min-h-full bg-canvas pb-6">
      <PageHeader
        title="Donor matching"
        subtitle={`Compatible with ${request.group} · sample donors`}
        onBack={onBack}
        right={<SampleTag label="Unverified" />}
      />

      <div className="space-y-4 px-4 pt-4">
        <div className="overflow-hidden rounded-[22px] border border-line/80 bg-white shadow-card">
          <div className="flex items-center justify-between border-b border-line/70 bg-brand-50/45 px-4 py-2">
            <span className="flex items-center gap-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-brand-700">
              <UsersRound className="h-3 w-3" />
              Matching for {request.id}
            </span>
            <StatusPill status={request.status} />
          </div>
          <div className="p-4">
            <div className="flex items-start gap-3">
              <BloodGroupTag group={request.group} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13px] font-extrabold leading-tight tracking-tight text-ink">
                    {request.hospital}
                  </p>
                  <UrgencyPill urgency={request.urgency} />
                </div>
                <p className="mt-1 flex items-center gap-1 text-[9.5px] font-semibold text-muted">
                  <MapPin className="h-2.5 w-2.5 text-brand-500" />
                  {request.area} · {request.distance} away
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 rounded-md bg-brand-50 px-1.5 py-1 text-[9px] font-extrabold text-brand-700">
                    <Droplets className="h-2.5 w-2.5" />
                    {request.units} units
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-canvas px-1.5 py-1 text-[9px] font-bold text-muted">
                    <Clock3 className="h-2.5 w-2.5" />
                    Needed {request.neededBy}
                  </span>
                  <span className="flex items-center gap-1 rounded-md bg-canvas px-1.5 py-1 text-[9px] font-bold text-muted">
                    <Building2 className="h-2.5 w-2.5" />
                    {request.patient}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-line/70 bg-canvas/70 px-2.5 py-2">
              <p className="text-[8.5px] font-semibold leading-snug text-muted">
                Accepts <span className="font-extrabold text-ink">{DONOR_COMPATIBILITY[request.group].join(", ")}</span>
              </p>
              <button
                type="button"
                onClick={onViewTracking}
                className="flex shrink-0 items-center gap-0.5 text-[8.5px] font-extrabold text-brand-700 hover:text-brand-800"
              >
                Timeline
                <ArrowRight className="h-2.5 w-2.5" />
              </button>
            </div>
          </div>
        </div>

        <DemoNote
          text="Compatible donors are generated for this prototype. Availability and distances are not verified — never rely on this app in an emergency."
        />

        <div className="grid grid-cols-3 gap-2">
          <MatchStat value={compatible.length} label="Compatible" />
          <MatchStat value={availableNow} label="Available now" />
          <MatchStat value={within3} label="Within 3 km" />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                Compatible donors
                <span className="ml-1.5 rounded-full bg-brand-50 px-1.5 py-0.5 text-[9px] font-extrabold text-brand-700">
                  {donors.length}
                </span>
              </h2>
              <p className="mt-0.5 text-[9px] font-medium text-muted">Nearest first · sample profiles</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSortNearest((current) => !current);
                onToast(
                  sortNearest
                    ? "Sample donors reordered by response rate."
                    : "Sample donors reordered by nearest distance.",
                );
              }}
              className="flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-1 text-[9px] font-extrabold text-muted ring-1 ring-line transition hover:text-ink"
            >
              <Navigation className="h-3 w-3" />
              Sort: {sortNearest ? "distance" : "response"}
            </button>
          </div>

          <div className="mt-3 flex gap-2">
            {(["All", "Available now", "Within 3 km"] as MatchFilter[]).map((option) => (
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

          <div className="mt-3 space-y-2.5">
            {donors.map((donor) => (
              <DonorCard
                key={donor.id}
                donor={donor}
                isContacted={contactedDonorIds.includes(donor.id)}
                onContact={() => setSelectedDonor(donor)}
              />
            ))}
            {donors.length === 0 && (
              <Card className="px-4 py-7 text-center">
                <p className="text-[12px] font-extrabold text-ink">No donors in this demo filter</p>
                <p className="mt-1 text-[9.5px] text-muted">Try another filter or check blood bank inventory.</p>
                <Button variant="secondary" size="sm" className="mt-3" onClick={() => setFilter("All")}>
                  Clear filter
                </Button>
              </Card>
            )}
          </div>

          <p className="mt-2.5 flex items-start gap-1.5 px-1 text-[8.5px] font-medium leading-relaxed text-muted/80">
            <ShieldAlert className="mt-0.5 h-3 w-3 shrink-0" />
            Donor availability is self-reported sample data and not verified. Distances are approximate.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenInventory}
          className="flex w-full items-center gap-3 rounded-[20px] border border-line/80 bg-white p-3.5 text-left shadow-card transition hover:border-zinc-300"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Package className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] font-extrabold text-ink">Need confirmed units faster?</span>
            <span className="mt-0.5 block text-[9px] font-medium leading-snug text-muted">
              Browse sample stock at nearby blood banks
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
        </button>

        <InfoBanner tone="info">
          In a real emergency, always contact the hospital blood bank and local emergency services directly.
        </InfoBanner>
      </div>

      <Sheet
        open={Boolean(selectedDonor)}
        onClose={() => setSelectedDonor(null)}
        title={selectedDonor ? `Contact ${selectedDonor.name.split(" ")[0]}` : "Contact donor"}
        subtitle="This is a simulated donor contact. No call, message or personal data is shared."
        footer={
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" full onClick={() => confirmContact("message")}>
              <MessageSquare className="h-3.5 w-3.5" />
              Send demo text
            </Button>
            <Button full onClick={() => confirmContact("call")}>
              <Phone className="h-3.5 w-3.5" />
              Simulate call
            </Button>
          </div>
        }
      >
        {selectedDonor && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl border border-line/80 bg-canvas/60 p-3">
              <Avatar initials={selectedDonor.initials} tint={selectedDonor.tint} size={48} online />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="truncate text-[13px] font-extrabold text-ink">{selectedDonor.name}</p>
                  <BadgeCheck className="h-3.5 w-3.5 text-muted/40" />
                </div>
                <p className="mt-0.5 text-[9.5px] font-semibold text-muted">
                  {selectedDonor.group} · {selectedDonor.area} · ≈{selectedDonor.distance}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-extrabold text-emerald-700">
                  <span className="h-1 w-1 rounded-full bg-emerald-500" />
                  {selectedDonor.availability} (sample)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-canvas px-2 py-2 text-center">
                <p className="text-[13px] font-extrabold text-ink">{selectedDonor.donations}</p>
                <p className="mt-0.5 text-[7.5px] font-bold uppercase tracking-wide text-muted">Donations</p>
              </div>
              <div className="rounded-xl bg-canvas px-2 py-2 text-center">
                <p className="text-[13px] font-extrabold text-ink">{selectedDonor.responseRate}%</p>
                <p className="mt-0.5 text-[7.5px] font-bold uppercase tracking-wide text-muted">Response</p>
              </div>
              <div className="rounded-xl bg-canvas px-2 py-2 text-center">
                <p className="text-[13px] font-extrabold text-ink">{selectedDonor.lastDonated.replace(" ago", "")}</p>
                <p className="mt-0.5 text-[7.5px] font-bold uppercase tracking-wide text-muted">Last donated</p>
              </div>
            </div>

            <div className="space-y-2 rounded-2xl border border-line/80 p-3">
              <Row label="Compatible request" value={`${request.group} · ${request.units} units`} />
              <Row label="Hospital" value={request.hospital} />
              <Row label="Phone (masked)" value={selectedDonor.phone} />
              <Row label="Distance" value={`Approx. ${selectedDonor.distance}`} />
            </div>

            <DemoNote
              compact
              text="Contact details are fictional. Confirming only updates the demo tracking timeline."
            />
          </div>
        )}
      </Sheet>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[9px] font-semibold text-muted">{label}</span>
      <span className="text-right text-[9.5px] font-extrabold text-ink">{value}</span>
    </div>
  );
}

function MatchStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-[15px] border border-line/80 bg-white px-2 py-2.5 text-center shadow-card">
      <p className="text-[16px] font-extrabold leading-none tracking-tight text-ink">{value}</p>
      <p className="mt-1 truncate text-[7.5px] font-bold uppercase tracking-[0.06em] text-muted">{label}</p>
    </div>
  );
}

function DonorCard({
  donor,
  isContacted,
  onContact,
}: {
  donor: Donor;
  isContacted: boolean;
  onContact: () => void;
}) {
  const available = donor.availability !== "Unavailable";

  return (
    <div className="rounded-[20px] border border-line/80 bg-white p-3.5 shadow-card transition hover:border-zinc-300">
      <div className="flex items-start gap-3">
        <Avatar initials={donor.initials} tint={donor.tint} size={43} online={available} />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <p className="truncate text-[12px] font-extrabold tracking-tight text-ink">{donor.name}</p>
                <ThumbsUp className="h-2.5 w-2.5 shrink-0 text-muted/40" />
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[9px] font-semibold text-muted">
                <MapPin className="h-2.5 w-2.5 shrink-0 text-brand-500" />
                {donor.area} · approx. {donor.distance}
              </p>
            </div>
            <span className="flex shrink-0 items-center gap-1 rounded-lg bg-brand-50 px-1.5 py-1 text-[10px] font-extrabold text-brand-700 ring-1 ring-brand-100">
              <Droplets className="h-2.5 w-2.5" />
              {donor.group}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[7.5px] font-extrabold",
                available ? "bg-emerald-50 text-emerald-700" : "bg-zinc-100 text-zinc-500",
              )}
            >
              <span
                className={cn("h-1 w-1 rounded-full", available ? "bg-emerald-500" : "bg-zinc-400")}
              />
              {donor.availability}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-1.5 py-0.5 text-[7.5px] font-bold text-muted">
              <CalendarClock className="h-2 w-2" />
              {donor.lastDonated}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-1.5 py-0.5 text-[7.5px] font-bold text-muted">
              <ThumbsUp className="h-2 w-2" />
              {donor.responseRate}%
            </span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-line/70 pt-2.5">
        <p className="text-[8px] font-medium text-muted">
          Sample profile · <span className="font-bold">{donor.donations} donations</span>
        </p>
        {isContacted ? (
          <span className="flex h-8 items-center gap-1 rounded-full bg-emerald-50 px-3 text-[8.5px] font-extrabold text-emerald-700">
            <Check className="h-3 w-3" strokeWidth={3} />
            Contacted
          </span>
        ) : (
          <Button
            size="sm"
            variant={available ? "soft" : "secondary"}
            onClick={onContact}
            disabled={!available}
            className="h-8 rounded-full px-3 text-[9px]"
          >
            <Phone className="h-3 w-3" />
            {available ? "Contact" : "Not available"}
          </Button>
        )}
      </div>
    </div>
  );
}

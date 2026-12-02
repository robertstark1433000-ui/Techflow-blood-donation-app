import {
  Building2,
  Check,
  Clock3,
  Info,
  LocateFixed,
  MapPin,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useState } from "react";
import { PageHeader } from "../components/ui";
import { Button, DemoNote, InfoBanner, SampleTag, UnitStepper } from "../components/ui";
import { BLOOD_GROUPS, type BloodGroup, type Urgency } from "../lib/data";
import { cn } from "../utils/cn";

export interface NewRequestValues {
  group: BloodGroup;
  units: number;
  hospital: string;
  area: string;
  urgency: Urgency;
  neededBy: string;
  patient: string;
  requester: string;
  notes: string;
}

const urgencyOptions: {
  value: Urgency;
  helper: string;
  defaultTime: string;
  icon: typeof ShieldAlert;
}[] = [
  {
    value: "Critical",
    helper: "Within 1 hour",
    defaultTime: "Within 45 minutes",
    icon: ShieldAlert,
  },
  { value: "Urgent", helper: "Within 6 hours", defaultTime: "Today, 6:30 PM", icon: Clock3 },
  { value: "Planned", helper: "Future need", defaultTime: "Tomorrow, 10:00 AM", icon: Info },
];

const inputBase =
  "h-11 w-full rounded-xl border bg-white px-3 text-[11.5px] font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-muted/55 focus:ring-2";

export function NewRequestScreen({
  onBack,
  onSubmit,
  onToast,
}: {
  onBack: () => void;
  onSubmit: (values: NewRequestValues) => void;
  onToast: (message: string) => void;
}) {
  const [group, setGroup] = useState<BloodGroup | null>(null);
  const [units, setUnits] = useState(2);
  const [hospital, setHospital] = useState("");
  const [area, setArea] = useState("");
  const [urgency, setUrgency] = useState<Urgency>("Critical");
  const [neededBy, setNeededBy] = useState("Within 45 minutes");
  const [patient, setPatient] = useState("");
  const [requester, setRequester] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleUrgency(next: Urgency) {
    setUrgency(next);
    const option = urgencyOptions.find((item) => item.value === next);
    if (option) setNeededBy(option.defaultTime);
  }

  function autofill() {
    setGroup("B+");
    setUnits(3);
    setHospital("St. Mary's Hospital");
    setArea("Koramangala 5th Block");
    setUrgency("Critical");
    setNeededBy("Within 45 minutes");
    setPatient("Road accident · Trauma care");
    setRequester("Aarav Mehta");
    setNotes("Sample request created for the TECHFLOW college prototype. No real alerts should be sent.");
    setErrors({});
    onToast("Sample request details filled in.");
  }

  function handleSubmit() {
    const nextErrors: Record<string, string> = {};
    if (!group) nextErrors.group = "Select a blood group";
    if (!hospital.trim()) nextErrors.hospital = "Enter the hospital name";
    if (!area.trim()) nextErrors.area = "Add a location for the hospital";
    if (!neededBy.trim()) nextErrors.neededBy = "Add a needed-by time";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !group) return;

    onSubmit({
      group,
      units,
      hospital: hospital.trim(),
      area: area.trim(),
      urgency,
      neededBy: neededBy.trim(),
      patient: patient.trim() || "General requirement",
      requester: requester.trim() || "Demo coordinator",
      notes: notes.trim(),
    });
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <PageHeader
        title="New blood request"
        subtitle="Create a sample patient request"
        onBack={onBack}
        right={<SampleTag label="Not live" />}
      />

      <div className="space-y-3.5 px-4 pb-4 pt-4">
        <button
          type="button"
          onClick={autofill}
          className="flex w-full items-center gap-2.5 rounded-[16px] border border-dashed border-brand-300 bg-brand-50/60 px-3 py-2.5 text-left transition hover:bg-brand-50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span className="flex-1">
            <span className="block text-[10.5px] font-extrabold text-brand-800">Use sample details</span>
            <span className="mt-0.5 block text-[9px] font-medium text-brand-700/70">
              Fill this form with realistic demo data
            </span>
          </span>
          <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-brand-700">Autofill</span>
        </button>

        <div className="overflow-hidden rounded-[22px] border border-line/80 bg-white shadow-card">
          <div className="border-b border-line/70 px-4 py-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-extrabold tracking-tight text-ink">Blood needed</p>
              <span className="rounded-full bg-canvas px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-muted">
                Required
              </span>
            </div>
            <p className="mt-0.5 text-[9px] font-medium text-muted">Choose the recipient&apos;s blood group.</p>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-4 gap-2">
              {BLOOD_GROUPS.map((bloodGroup) => {
                const selected = group === bloodGroup;
                return (
                  <button
                    key={bloodGroup}
                    type="button"
                    onClick={() => {
                      setGroup(bloodGroup);
                      setErrors((prev) => ({ ...prev, group: "" }));
                    }}
                    aria-pressed={selected}
                    className={cn(
                      "relative flex h-11 items-center justify-center rounded-xl border text-[13px] font-extrabold tracking-tight transition",
                      selected
                        ? "border-brand-600 bg-brand-600 text-white shadow-[0_6px_14px_-8px_rgba(216,21,57,0.7)]"
                        : errors.group
                          ? "border-brand-200 bg-brand-50/30 text-ink hover:border-brand-300"
                          : "border-line bg-white text-ink hover:border-zinc-300 hover:bg-canvas",
                    )}
                  >
                    {bloodGroup}
                    {selected && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-ink">
                        <Check className="h-2 w-2 text-white" strokeWidth={3.5} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {errors.group && <ErrorText text={errors.group} />}

            <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3.5">
              <div>
                <p className="text-[11px] font-extrabold text-ink">Units required</p>
                <p className="mt-0.5 text-[8.5px] font-medium text-muted">Approx. 350–450 mL per unit</p>
              </div>
              <UnitStepper value={units} onChange={setUnits} />
            </div>
          </div>
        </div>

        <div className="rounded-[22px] border border-line/80 bg-white p-4 shadow-card">
          <p className="text-[12px] font-extrabold tracking-tight text-ink">Hospital & location</p>
          <p className="mt-0.5 text-[9px] font-medium text-muted">Where should donors coordinate?</p>

          <div className="mt-3.5 space-y-3">
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1 text-[9.5px] font-bold text-ink">
                Hospital name <span className="text-brand-500">*</span>
              </span>
              <span
                className={cn(
                  "flex h-11 items-center gap-2 rounded-xl border bg-white px-3 transition focus-within:ring-2",
                  errors.hospital
                    ? "border-brand-300 focus-within:border-brand-400 focus-within:ring-brand-100"
                    : "border-line focus-within:border-brand-400 focus-within:ring-brand-100",
                )}
              >
                <Building2 className="h-3.5 w-3.5 shrink-0 text-muted" />
                <input
                  value={hospital}
                  onChange={(event) => {
                    setHospital(event.target.value);
                    setErrors((prev) => ({ ...prev, hospital: "" }));
                  }}
                  placeholder="e.g. St. Mary's Hospital"
                  className="min-w-0 flex-1 bg-transparent text-[11.5px] font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted/55"
                />
              </span>
              {errors.hospital && <ErrorText text={errors.hospital} />}
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center justify-between text-[9.5px] font-bold text-ink">
                <span>
                  Hospital location <span className="text-brand-500">*</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setArea("Koramangala 5th Block, Bengaluru");
                    setErrors((prev) => ({ ...prev, area: "" }));
                    onToast("Demo location selected: Koramangala, Bengaluru.");
                  }}
                  className="flex items-center gap-1 text-[8.5px] font-extrabold text-brand-700 hover:text-brand-800"
                >
                  <LocateFixed className="h-2.5 w-2.5" />
                  Use current
                </button>
              </span>
              <span
                className={cn(
                  "flex h-11 items-center gap-2 rounded-xl border bg-white px-3 transition focus-within:ring-2",
                  errors.area
                    ? "border-brand-300 focus-within:border-brand-400 focus-within:ring-brand-100"
                    : "border-line focus-within:border-brand-400 focus-within:ring-brand-100",
                )}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted" />
                <input
                  value={area}
                  onChange={(event) => {
                    setArea(event.target.value);
                    setErrors((prev) => ({ ...prev, area: "" }));
                  }}
                  placeholder="Area, street or landmark"
                  className="min-w-0 flex-1 bg-transparent text-[11.5px] font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted/55"
                />
              </span>
              {errors.area && <ErrorText text={errors.area} />}
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1 text-[9.5px] font-bold text-ink">
                <Stethoscope className="h-3 w-3 text-muted" />
                Patient / department
                <span className="ml-1 font-medium text-muted/60">(optional)</span>
              </span>
              <input
                value={patient}
                onChange={(event) => setPatient(event.target.value)}
                placeholder="e.g. Road accident · Trauma care"
                className={cn(inputBase, "border-line focus:border-brand-400 focus:ring-brand-100")}
              />
            </label>
          </div>
        </div>

        <div className="rounded-[22px] border border-line/80 bg-white p-4 shadow-card">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-extrabold tracking-tight text-ink">Urgency</p>
              <p className="mt-0.5 text-[9px] font-medium text-muted">Sets the demo alert priority.</p>
            </div>
            <span className="rounded-full bg-brand-50 px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide text-brand-700">
              Sample alert
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {urgencyOptions.map((option) => {
              const Icon = option.icon;
              const selected = urgency === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleUrgency(option.value)}
                  aria-pressed={selected}
                  className={cn(
                    "flex flex-col items-start rounded-xl border px-2.5 py-2.5 text-left transition",
                    selected
                      ? option.value === "Critical"
                        ? "border-brand-500 bg-brand-50/70"
                        : option.value === "Urgent"
                          ? "border-amber-400 bg-amber-50"
                          : "border-zinc-400 bg-zinc-50"
                      : "border-line bg-white hover:border-zinc-300",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-3.5 w-3.5",
                      option.value === "Critical"
                        ? "text-brand-600"
                        : option.value === "Urgent"
                          ? "text-amber-600"
                          : "text-zinc-500",
                    )}
                  />
                  <span className="mt-1.5 text-[10px] font-extrabold text-ink">{option.value}</span>
                  <span className="mt-0.5 text-[7.5px] font-semibold leading-tight text-muted">{option.helper}</span>
                </button>
              );
            })}
          </div>

          <label className="mt-3 block">
            <span className="mb-1.5 flex items-center gap-1 text-[9.5px] font-bold text-ink">
              Needed by <span className="text-brand-500">*</span>
            </span>
            <span
              className={cn(
                "flex h-11 items-center gap-2 rounded-xl border bg-white px-3 transition focus-within:ring-2",
                errors.neededBy
                  ? "border-brand-300 focus-within:border-brand-400 focus-within:ring-brand-100"
                  : "border-line focus-within:border-brand-400 focus-within:ring-brand-100",
              )}
            >
              <Clock3 className="h-3.5 w-3.5 shrink-0 text-muted" />
              <input
                value={neededBy}
                onChange={(event) => setNeededBy(event.target.value)}
                placeholder="e.g. Today, 6:30 PM"
                className="min-w-0 flex-1 bg-transparent text-[11.5px] font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted/55"
              />
            </span>
            {errors.neededBy && <ErrorText text={errors.neededBy} />}
          </label>
        </div>

        <div className="rounded-[22px] border border-line/80 bg-white p-4 shadow-card">
          <p className="text-[12px] font-extrabold tracking-tight text-ink">Contact & notes</p>
          <p className="mt-0.5 text-[9px] font-medium text-muted">All fields in this section are optional.</p>
          <div className="mt-3 space-y-3">
            <input
              value={requester}
              onChange={(event) => setRequester(event.target.value)}
              placeholder="Contact person (e.g. Dr. Ananya Shenoy)"
              className={cn(inputBase, "border-line focus:border-brand-400 focus:ring-brand-100")}
            />
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Any coordination notes for the demo team"
              rows={3}
              className="w-full resize-none rounded-xl border border-line bg-white px-3 py-2.5 text-[11.5px] font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-muted/55 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        {hasErrors && (
          <InfoBanner tone="brand">Please complete the highlighted required fields to continue.</InfoBanner>
        )}

        <DemoNote
          text="Submitting creates a sample entry only. No hospital is alerted, no SMS is sent, and no donor is contacted."
        />
      </div>

      <div className="sticky bottom-0 z-20 mt-auto border-t border-line/80 bg-white/95 px-4 pb-4 pt-3 backdrop-blur-xl">
        <Button full size="lg" onClick={handleSubmit}>
          Create sample request
        </Button>
        <p className="mt-2 text-center text-[8.5px] font-medium text-muted">
          Prototype submission · no real medical request is made
        </p>
      </div>
    </div>
  );
}

function ErrorText({ text }: { text: string }) {
  return <p className="mt-1 text-[9px] font-bold text-brand-700">{text}</p>;
}

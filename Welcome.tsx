import { ArrowRight, Fingerprint, LockKeyhole, Mail, ShieldAlert, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { NetworkIllustration, Wordmark } from "../components/brand";
import { PrototypeBadge } from "../components/chrome";
import { Button, InfoBanner, Sheet } from "../components/ui";
import { cn } from "../utils/cn";

export function WelcomeScreen({
  onSignUp,
  onLogin,
}: {
  onSignUp: () => void;
  onLogin: () => void;
}) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [email, setEmail] = useState("aarav.mehta@example.com");
  const [password, setPassword] = useState("techflow-demo");
  const [error, setError] = useState("");

  function handleLogin() {
    if (!email.includes("@") || password.length < 6) {
      setError("Enter the demo email and a 6+ character password.");
      return;
    }
    setError("");
    setLoginOpen(false);
    onLogin();
  }

  return (
    <div className="flex min-h-full flex-col bg-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-brand-50" />
        <div className="pointer-events-none absolute -left-24 top-16 h-44 w-44 rounded-full bg-[#FBF7F4]" />

        <header className="relative flex items-center justify-between px-5 pb-2 pt-4">
          <Wordmark size={35} subtitle="Blood coordination" />
          <PrototypeBadge />
        </header>

        <div className="relative px-5 pt-6">
          <div className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50/70 px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-600" />
            </span>
            <span className="text-[8.5px] font-extrabold uppercase tracking-[0.13em] text-brand-700">
              One network. Four roles. Zero guesswork.
            </span>
          </div>

          <h1 className="text-balance text-[27px] font-extrabold leading-[1.18] tracking-[-0.04em] text-ink">
            Turning urgent blood requests into{" "}
            <span className="relative inline-block text-brand-600">
              coordinated action.
              <svg
                viewBox="0 0 200 9"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-[6px] w-full text-brand-200"
                aria-hidden="true"
              >
                <path d="M2 6.5C40 2 92 1 198 4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
              </svg>
            </span>
          </h1>
          <p className="mt-3 max-w-[320px] text-[11.5px] font-medium leading-[1.65] text-muted">
            Connect donors, hospitals, NGOs and blood banks around every request — from the first alert to the final
            drop.
          </p>
        </div>

        <div className="relative mt-1 px-4">
          <NetworkIllustration />
        </div>

        <div className="relative mx-5 mt-3 grid grid-cols-3 gap-1.5">
          {[
            ["01", "Request", "Hospital posts a need"],
            ["02", "Match", "Compatible donors"],
            ["03", "Fulfil", "Coordinated drop"],
          ].map(([step, title, body], index) => (
            <div
              key={step}
              className={cn(
                "relative rounded-[14px] border px-2 py-2",
                index === 0
                  ? "border-brand-100 bg-brand-50/60"
                  : "border-line/80 bg-canvas/50",
              )}
            >
              <p
                className={cn(
                  "text-[7.5px] font-extrabold uppercase tracking-[0.12em]",
                  index === 0 ? "text-brand-600" : "text-muted/60",
                )}
              >
                {step} · {title}
              </p>
              <p className="mt-0.5 text-[8.5px] font-semibold leading-tight text-ink/75">{body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto px-5 pb-5">
        <div className="mb-3 flex items-center justify-center gap-4">
          {[
            ["Live requests", "requests"],
            ["Donor matching", "matching"],
            ["Stock view", "inventory"],
          ].map(([label]) => (
            <span key={label} className="flex items-center gap-1.5 text-[9px] font-bold text-muted">
              <ShieldCheck className="h-3 w-3 text-emerald-500" strokeWidth={2.4} />
              {label}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="secondary" size="lg" onClick={() => setLoginOpen(true)}>
            Log in
          </Button>
          <Button size="lg" onClick={onSignUp}>
            Sign up
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          onClick={onSignUp}
          className="mx-auto mt-3 block text-[10px] font-bold text-muted underline decoration-line underline-offset-4 transition hover:text-ink"
        >
          Explore the college project demo
        </button>

        <div className="mt-4 flex items-start gap-2 rounded-[14px] border border-amber-200/70 bg-amber-50/70 px-3 py-2.5">
          <ShieldAlert className="mt-[1px] h-3.5 w-3.5 shrink-0 text-amber-600" strokeWidth={2.2} />
          <div className="min-w-0 flex-1">
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-amber-800/80">
              Demo data · not verified
            </p>
            <p className="mt-0.5 text-[9.5px] font-medium leading-[1.5] text-amber-900/75">
              All requests, donors and availability are unverified sample data. Not for real emergencies.
            </p>
          </div>
        </div>
      </div>

      <Sheet
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        title="Log in to TechFlow"
        subtitle="Prototype access uses the demo account below. Nothing is stored or sent."
      >
        <div className="space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold text-ink">Email address</span>
            <span className="flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
              <Mail className="h-3.5 w-3.5 text-muted" />
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[11.5px] font-semibold text-ink outline-none placeholder:text-muted/60"
                placeholder="you@example.com"
              />
            </span>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold text-ink">Password</span>
            <span className="flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-3 transition focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
              <LockKeyhole className="h-3.5 w-3.5 text-muted" />
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[11.5px] font-semibold text-ink outline-none placeholder:text-muted/60"
                placeholder="••••••••"
              />
            </span>
          </label>

          {error && <p className="text-[10px] font-semibold text-brand-700">{error}</p>}

          <InfoBanner tone="info">
            Demo mode: credentials are pre-filled for this college prototype. No authentication service is connected.
          </InfoBanner>

          <Button full size="lg" onClick={handleLogin}>
            <Fingerprint className="h-4 w-4" />
            Log in as demo donor
          </Button>

          <p className="text-center text-[9px] font-medium text-muted">
            By continuing, you acknowledge this is not a real medical service.
          </p>
        </div>
      </Sheet>
    </div>
  );
}

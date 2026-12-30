"use client";

import { useEffect, useState } from "react";
import { briefSchema, BRIEF_EVENT_TYPES, BRIEF_FORMATS, SUPPORT_OPTIONS } from "@/modules/event-briefs/schema";
import type { GeneratedBrief } from "@/modules/event-briefs/generate";
import { Label, FieldError, TextInput, Textarea, Select } from "@/elements/forms";
import { Button } from "@/elements/Button";
import { cn } from "@/lib/utils";

type Data = {
  eventType: string; objective: string; format: string;
  location: string; audienceSize: string; timeframe: string; support: string[];
  name: string; company: string; workEmail: string; phone: string; marketingOptIn: boolean;
};

const EMPTY: Data = {
  eventType: "", objective: "", format: "",
  location: "", audienceSize: "", timeframe: "", support: [],
  name: "", company: "", workEmail: "", phone: "", marketingOptIn: false,
};

const STEP_FIELDS: Record<number, (keyof Data)[]> = {
  1: ["eventType", "objective", "format"],
  2: ["location", "audienceSize", "timeframe", "support"],
  3: ["name", "company", "workEmail", "phone", "marketingOptIn"],
};

export function BriefBuilder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Data>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [result, setResult] = useState<{ reference: string; brief: GeneratedBrief } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  if (!open) return null;

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setData((d) => ({ ...d, [k]: v }));
  const toggleSupport = (s: string) =>
    setData((d) => ({ ...d, support: d.support.includes(s) ? d.support.filter((x) => x !== s) : [...d.support, s] }));

  function validateStep(n: number): boolean {
    const fields = STEP_FIELDS[n];
    const shape = Object.fromEntries(fields.map((f) => [f, true]));
    const partial = briefSchema.pick(shape as never).safeParse(data);
    if (partial.success) { setErrors({}); return true; }
    const fe: Record<string, string> = {};
    for (const issue of partial.error.issues) { const k = String(issue.path[0]); if (!fe[k]) fe[k] = issue.message; }
    setErrors(fe);
    return false;
  }

  function next() { if (validateStep(step)) setStep((s) => Math.min(3, s + 1)); }
  function back() { setErrors({}); setStep((s) => Math.max(1, s - 1)); }

  async function submit() {
    if (status === "submitting") return;
    const parsed = briefSchema.safeParse({ ...data, website: "" });
    if (!parsed.success) {
      const fe: Record<string, string> = {};
      for (const issue of parsed.error.issues) { const k = String(issue.path[0]); if (!fe[k]) fe[k] = issue.message; }
      setErrors(fe);
      // jump to earliest step with an error
      for (const n of [1, 2, 3]) if (STEP_FIELDS[n].some((f) => fe[f as string])) { setStep(n); break; }
      return;
    }
    setStatus("submitting"); setFormError(null);
    try {
      const res = await fetch("/api/public/event-briefs/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setFormError(json.message || "We couldn't generate your brief. Please try again."); setStatus("error"); return; }
      setResult({ reference: json.reference, brief: json.brief });
      setStatus("done");
    } catch { setFormError("Something went wrong. Please try again."); setStatus("error"); }
  }

  async function downloadPdf() {
    if (!result || downloading) return;
    setDownloading(true);
    try {
      const res = await fetch("/api/public/event-briefs/pdf/", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: result.brief }),
      });
      if (!res.ok) throw new Error("pdf");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${result.reference}-event-brief.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      setFormError("We couldn't prepare the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-ink/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog" aria-modal="true" aria-labelledby="brief-title"
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-[28px] bg-white p-6 shadow-float sm:rounded-[28px] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="t-eyebrow">Corporate Event Brief Builder</p>
            <h2 id="brief-title" className="t-h3 mt-1">{status === "done" ? "Your brief is ready" : "Let's give your event direction."}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 flex-none place-items-center rounded-full border border-line text-ink hover:bg-paper">✕</button>
        </div>

        {status !== "done" && (
          <>
            {/* progress */}
            <div className="mt-5 flex items-center gap-2" aria-label={`Step ${step} of 3`}>
              {[1, 2, 3].map((n) => (
                <div key={n} className={cn("h-1.5 flex-1 rounded-full transition-colors", n <= step ? "bg-red" : "bg-line")} />
              ))}
            </div>
            <p className="mt-2 text-[12px] font-medium text-mute">Step {step} of 3</p>
          </>
        )}

        {/* STEP 1 */}
        {status !== "done" && step === 1 && (
          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="b-type">What are you planning?</Label>
              <Select id="b-type" value={data.eventType} onChange={(e) => set("eventType", e.target.value)} invalid={!!errors.eventType}>
                <option value="" disabled>Choose…</option>
                {BRIEF_EVENT_TYPES.map((t) => <option key={t}>{t}</option>)}
              </Select>
              <FieldError id="e-type" message={errors.eventType} />
            </div>
            <div>
              <Label htmlFor="b-obj">What is the main objective?</Label>
              <Textarea id="b-obj" value={data.objective} onChange={(e) => set("objective", e.target.value)} placeholder="e.g. Launch a new product to 150 existing customers" invalid={!!errors.objective} />
              <FieldError id="e-obj" message={errors.objective} />
            </div>
            <div>
              <Label htmlFor="b-format">Is it in-person, virtual or hybrid?</Label>
              <Select id="b-format" value={data.format} onChange={(e) => set("format", e.target.value)} invalid={!!errors.format}>
                <option value="" disabled>Choose…</option>
                {BRIEF_FORMATS.map((t) => <option key={t}>{t}</option>)}
              </Select>
              <FieldError id="e-format" message={errors.format} />
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {status !== "done" && step === 2 && (
          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="b-loc" optional>Preferred location</Label><TextInput id="b-loc" value={data.location} onChange={(e) => set("location", e.target.value)} placeholder="e.g. London, or not decided yet" /></div>
              <div><Label htmlFor="b-aud" optional>Expected audience size</Label><TextInput id="b-aud" value={data.audienceSize} onChange={(e) => set("audienceSize", e.target.value)} placeholder="e.g. 50–100" /></div>
            </div>
            <div><Label htmlFor="b-time" optional>Target date or timeframe</Label><TextInput id="b-time" value={data.timeframe} onChange={(e) => set("timeframe", e.target.value)} placeholder="e.g. Autumn 2026, or not decided yet" /></div>
            <div>
              <Label htmlFor="b-support">What support is needed?</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {SUPPORT_OPTIONS.map((s) => (
                  <label key={s} className={cn("flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-[13.5px] transition-colors", data.support.includes(s) ? "border-red bg-red-soft text-ink" : "border-line text-slate hover:bg-paper")}>
                    <input type="checkbox" checked={data.support.includes(s)} onChange={() => toggleSupport(s)} className="h-4 w-4 accent-[var(--color-red)]" />
                    {s}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {status !== "done" && step === 3 && (
          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="b-name">Full name</Label><TextInput id="b-name" value={data.name} onChange={(e) => set("name", e.target.value)} invalid={!!errors.name} /><FieldError id="e-name" message={errors.name} /></div>
              <div><Label htmlFor="b-co">Company</Label><TextInput id="b-co" value={data.company} onChange={(e) => set("company", e.target.value)} invalid={!!errors.company} /><FieldError id="e-co" message={errors.company} /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><Label htmlFor="b-email">Work email</Label><TextInput id="b-email" type="email" value={data.workEmail} onChange={(e) => set("workEmail", e.target.value)} invalid={!!errors.workEmail} /><FieldError id="e-email" message={errors.workEmail} /></div>
              <div><Label htmlFor="b-phone" optional>Phone number</Label><TextInput id="b-phone" type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} /></div>
            </div>
            <label className="flex items-start gap-3 text-[13px] text-mute">
              <input type="checkbox" checked={data.marketingOptIn} onChange={(e) => set("marketingOptIn", e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--color-red)]" />
              <span>Keep me updated with occasional event insights. (Optional.)</span>
            </label>
            <p className="text-[12px] text-mute-2">We use your details to prepare your brief and respond to you. See our Privacy Policy.</p>
          </div>
        )}

        {/* DONE */}
        {status === "done" && result && (
          <div className="mt-5">
            <div className="rounded-2xl border border-line bg-paper p-5">
              <p className="text-[13px] text-mute">Reference</p>
              <p className="font-[family-name:var(--font-heading)] text-[18px] font-bold text-ink">{result.reference}</p>
            </div>
            <p className="mt-4 text-[14px] text-mute">Your preliminary one-page brief has been generated. Download it below, then send it to us when you&apos;re ready to talk it through.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={downloadPdf} disabled={downloading} className="inline-flex h-[50px] items-center justify-center rounded-[13px] bg-red px-6 text-[14px] font-semibold text-white shadow-cta hover:bg-red-dark disabled:opacity-70">
                {downloading ? "Preparing…" : "Download your brief (PDF)"}
              </button>
              <Button href="/contact/" variant="secondary">Discuss your event</Button>
            </div>
          </div>
        )}

        {formError && <p role="alert" className="mt-4 rounded-xl bg-red-soft px-4 py-3 text-[13px] text-red-dark">{formError}</p>}

        {/* Controls */}
        {status !== "done" && (
          <div className="mt-7 flex items-center justify-between gap-3">
            <button type="button" onClick={back} disabled={step === 1} className="text-[14px] font-medium text-mute disabled:opacity-40">← Back</button>
            {step < 3 ? (
              <button type="button" onClick={next} className="inline-flex h-[48px] items-center rounded-[13px] bg-red px-6 text-[14px] font-semibold text-white shadow-cta hover:bg-red-dark">Continue</button>
            ) : (
              <button type="button" onClick={submit} disabled={status === "submitting"} className="inline-flex h-[48px] items-center rounded-[13px] bg-red px-6 text-[14px] font-semibold text-white shadow-cta hover:bg-red-dark disabled:opacity-70">
                {status === "submitting" ? "Generating…" : "Generate my brief"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

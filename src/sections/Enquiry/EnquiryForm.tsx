"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { EVENT_TYPES, enquirySchema } from "@/modules/enquiries/schema";
import { Label, FieldError, TextInput, Textarea, Select } from "@/elements/forms";
import { Button } from "@/elements/Button";
import { Chevron } from "@/elements/icons";

type Status = "idle" | "submitting" | "success" | "error";

/** Match each service URL to the exact accepted event-type label. */
const SERVICE_EVENT_TYPE:Record<string,(typeof EVENT_TYPES)[number]>={
 "cxo-meetups":"CXO Meet-up",
 "business-networking":"Business Networking Event",
 "business-launch":"Business Launch Event",
 "international-tours-delegations":"International Tour / Delegation",
 "award-shows":"Award Show",
 "venue-hotel-booking":"Venue & Hotel Booking",
};

export function EnquiryForm({ sourcePage, serviceSlug }: { sourcePage?: string; serviceSlug?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return; // prevent duplicate
    setErrors({});
    setFormError(null);

    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get("name") || ""),
      company: String(fd.get("company") || ""),
      workEmail: String(fd.get("workEmail") || ""),
      eventType: String(fd.get("eventType") || ""),
      description: String(fd.get("description") || ""),
      phone: String(fd.get("phone") || ""),
      eventDate: String(fd.get("eventDate") || ""),
      attendees: String(fd.get("attendees") || ""),
      location: String(fd.get("location") || ""),
      services: String(fd.get("services") || ""),
      budgetRange: String(fd.get("budgetRange") || ""),
      marketingOptIn: fd.get("marketingOptIn") === "on",
      website: String(fd.get("website") || ""), // honeypot
      sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : ""),
      serviceSlug: serviceSlug || "",
    };

    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      const first = document.querySelector<HTMLElement>(`[name="${Object.keys(fieldErrors)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/public/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 422 && json.fieldErrors) setErrors(json.fieldErrors);
        setFormError(json.message || "We couldn't send your enquiry. Please try again.");
        setStatus("error");
        return;
      }
      setReference(json.reference ?? null);
      setStatus("success");
    } catch {
      setFormError("Something went wrong sending your enquiry. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[24px] border border-line bg-white p-8 shadow-card">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-soft text-red">✓</div>
        <h3 className="t-h3">Enquiry received</h3>
        <p className="mt-3 text-[14.5px] text-mute">
          Thank you — we&apos;ve received your event enquiry{reference ? <> and logged it under reference <span className="font-semibold text-ink">{reference}</span></> : ""}. We&apos;ll review your brief and come back to you about the next steps.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/#lead-magnet" variant="secondary">Build your event brief</Button>
          <Button href="/services/" variant="ghost">Explore our services</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="ee-enquiry-form rounded-[30px] border border-[#ece6e1] bg-white p-6 shadow-[0_20px_43px_rgba(25,25,25,.075)] sm:p-9">
      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <span className="sr-only"><Label htmlFor="name">Full Name</Label></span>
          <TextInput id="name" name="name" placeholder="Full name *" autoComplete="name" invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined} required />
          <FieldError id="err-name" message={errors.name} />
        </div>
        <div>
          <span className="sr-only"><Label htmlFor="company">Company Name</Label></span>
          <TextInput id="company" name="company" placeholder="Company name *" autoComplete="organization" invalid={!!errors.company} aria-describedby={errors.company ? "err-company" : undefined} required />
          <FieldError id="err-company" message={errors.company} />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <span className="sr-only"><Label htmlFor="workEmail">Work Email</Label></span>
          <TextInput id="workEmail" name="workEmail" placeholder="Work email *" type="email" autoComplete="email" invalid={!!errors.workEmail} aria-describedby={errors.workEmail ? "err-workEmail" : undefined} required />
          <FieldError id="err-workEmail" message={errors.workEmail} />
        </div>
        <div>
          <span className="sr-only"><Label htmlFor="eventType">Event Type</Label></span>
          <Select id="eventType" name="eventType" defaultValue={SERVICE_EVENT_TYPE[serviceSlug??""]??""} invalid={!!errors.eventType} aria-describedby={errors.eventType ? "err-eventType" : undefined} required>
            <option value="" disabled>Event type *</option>
            {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
          <FieldError id="err-eventType" message={errors.eventType} />
        </div>
      </div>

      <div className="mt-4">
        <span className="sr-only"><Label htmlFor="description">Tell Us About Your Event</Label></span>
        <Textarea id="description" name="description" placeholder="Tell us about your event: format, location, audience and what you need help with *" invalid={!!errors.description} aria-describedby={errors.description ? "err-description" : undefined} required />
        <FieldError id="err-description" message={errors.description} />
      </div>

      {/* Short privacy explanation without marketing opt-in or extra-details UI. */}
      <p className="mt-4 text-[11.5px] leading-[1.7] text-mute-2">
        We use your information to respond to this enquiry. Read our{" "}
        <Link href="/legal/privacy-policy/" className="font-medium text-red underline underline-offset-2">Privacy Policy</Link>.
      </p>

      {formError && <p role="alert" className="mt-4 rounded-xl bg-red-soft px-4 py-3 text-[13px] text-red-dark">{formError}</p>}

      <div className="mt-5">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[14px] bg-red px-7 text-[15px] font-semibold text-white shadow-cta transition-all duration-300 hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Request a callback"}
          {status !== "submitting" && <Chevron className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" />}
        </button>
      </div>
    </form>
  );
}

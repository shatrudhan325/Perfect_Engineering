"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { company } from "@/data/company";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { enquirySchema, timelines, type Enquiry, type EnquiryKind } from "@/lib/validation";
import { Button } from "@/components/ui/button";

type Field = {
  name: Exclude<keyof Enquiry, "kind" | "consent" | "website">;
  label: string;
  type?: "email" | "tel";
  maxLength?: number;
  autoComplete?: string;
  options?: { value: string; text: string }[];
};

const identityFields: Field[] = [
  { name: "name", label: "Full name", maxLength: 100, autoComplete: "name" },
  { name: "company", label: "Company name", maxLength: 120, autoComplete: "organization" },
  { name: "designation", label: "Designation", maxLength: 100, autoComplete: "organization-title" },
  { name: "email", label: "Business email", type: "email", maxLength: 254, autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", maxLength: 35, autoComplete: "tel" },
];
const extra = { value: "other", text: "Other / to be discussed" };
const quoteFields: Field[] = [
  { name: "service", label: "Required service", options: [...services.map(({ slug, title }) => ({ value: slug, text: title })), extra] },
  { name: "industry", label: "Industry", options: [...industries.map(({ slug, title }) => ({ value: slug, text: title })), extra] },
  { name: "location", label: "Project location", maxLength: 160 },
  { name: "timeline", label: "Estimated project timeline", options: timelines.map((timeline) => ({ value: timeline, text: timeline })) },
];

export function EnquiryForm({ kind }: { kind: EnquiryKind }) {
  const isQuote = kind === "quote";
  const request = useRef<{ key: string; payload: string } | null>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const errorBox = useRef<HTMLParagraphElement>(null);
  const { register, handleSubmit, setError, setValue, reset, clearErrors, formState } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { kind, website: "", consent: false, service: "", industry: "", timeline: "" },
  });

  useEffect(() => {
    if (!isQuote) return;
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const industry = params.get("industry");
    if (services.some(({ slug }) => slug === service) && service) setValue("service", service);
    if (industries.some(({ slug }) => slug === industry) && industry) setValue("industry", industry);
  }, [isQuote, setValue]);

  useEffect(() => {
    if (formState.isSubmitSuccessful) confirmation.current?.focus();
  }, [formState.isSubmitSuccessful]);

  useEffect(() => {
    if (formState.errors.root?.server) errorBox.current?.focus();
  }, [formState.errors.root?.server]);

  async function send(values: Enquiry) {
    clearErrors("root.server");
    try {
      const payload = JSON.stringify(values);
      const pending = request.current;
      const key = pending?.payload === payload ? pending.key : globalThis.crypto?.randomUUID?.();
      request.current = key ? { key, payload } : null;
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(key ? { "Idempotency-Key": key } : {}),
        },
        body: payload,
      });
      const result: { success?: boolean; message?: string; fields?: Record<string, string[]> } = await response.json();
      if (!response.ok || result.success !== true) {
        for (const [field, messages] of Object.entries(result.fields ?? {})) {
          if ([...identityFields, ...quoteFields, { name: "message" }, { name: "consent" }].some(({ name }) => name === field)) {
            setError(field as keyof Enquiry, { message: messages[0] });
          }
        }
        setError("root.server", { message: result.message ?? "Your enquiry could not be sent." });
      } else {
        request.current = null;
      }
    } catch {
      setError("root.server", { message: "We couldn’t reach the enquiry service. Try again or email us directly." });
    }
  }

  const fields = isQuote ? [...identityFields, ...quoteFields] : identityFields.filter(({ name }) => name !== "company" && name !== "designation");
  const errors: FieldErrors<Enquiry> = formState.errors;
  const messageError = errors.message?.message;
  const consentError = errors.consent?.message;

  if (formState.isSubmitSuccessful) {
    return <div className="form-success" ref={confirmation} tabIndex={-1}>
      <CheckCircle2 size={34} aria-hidden />
      <h2>Enquiry sent.</h2>
      <p>Thank you for contacting Perfect Engineering.</p>
      <Button variant="outline" type="button" onClick={() => reset()}>Send Another Enquiry</Button>
    </div>;
  }

  return (
    <form className="enquiry-form" method="post" action="/api/enquiry" noValidate onSubmit={handleSubmit(send)}>
      <noscript><p>Enable JavaScript to use this form, or <a href={`mailto:${company.email}`}>email our team</a>.</p></noscript>
      <fieldset disabled={formState.isSubmitting}>
        <legend className="sr-only">{isQuote ? "Quotation enquiry" : "Contact enquiry"}</legend>
        <input type="hidden" {...register("kind")} />
        <div className="form-honeypot" aria-hidden="true"><label>Leave this field blank <input autoComplete="off" tabIndex={-1} {...register("website")} /></label></div>
        <div className="form-grid">
          {fields.map(({ name, label, type, maxLength, autoComplete, options }) => {
            const id = `enquiry-${name}`;
            const message = errors[name]?.message;
            const a11y = { id, required: true, "aria-invalid": Boolean(message), "aria-describedby": message ? `${id}-error` : undefined };
            return (
              <div className="form-field" key={name}>
                <label htmlFor={id}>{label}</label>
                {options ? <select {...a11y} {...register(name)}><option value="">Select an option</option>{options.map((option) => <option key={option.value} value={option.value}>{option.text}</option>)}</select>
                  : <input type={type ?? "text"} autoComplete={autoComplete} maxLength={maxLength} {...a11y} {...register(name)} />}
                {message && <p className="field-error" id={`${id}-error`}>{message}</p>}
              </div>
            );
          })}
          <div className="form-field form-wide">
            <label htmlFor="enquiry-message">{isQuote ? "Project requirements" : "Message"}</label>
            <textarea id="enquiry-message" required rows={5} maxLength={3000} aria-invalid={Boolean(messageError)}
              aria-describedby={messageError ? "enquiry-message-error" : undefined} {...register("message")} />
            {messageError && <p className="field-error" id="enquiry-message-error">{messageError}</p>}
          </div>
        </div>
        <div className="form-consent">
          <input id="enquiry-consent" type="checkbox" required aria-invalid={Boolean(consentError)}
            aria-describedby={consentError ? "enquiry-consent-error" : "privacy-link"} {...register("consent")} />
          <div>
            <label htmlFor="enquiry-consent">I agree that Perfect Engineering may use my details to respond to this enquiry.</label>
            <Link id="privacy-link" href="/privacy-policy">Read the Privacy Policy</Link>
            {consentError && <p className="field-error" id="enquiry-consent-error">{consentError}</p>}
          </div>
        </div>
        {errors.root?.server?.message && <p className="form-error" role="alert" ref={errorBox} tabIndex={-1}>
          {errors.root.server.message} <a href={`mailto:${company.email}`}>Email our team</a>
        </p>}
        <Button type="submit" variant="primary">
          {formState.isSubmitting && <LoaderCircle className="spinner" size={18} aria-hidden />}
          {formState.isSubmitting ? "Sending…" : isQuote ? "Send Quote Request" : "Send Enquiry"}
        </Button>
      </fieldset>
    </form>
  );
}

import { company } from "@/data/company";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import type { Enquiry } from "./validation";

export type Mailer = (enquiry: Enquiry, idempotencyKey: string | undefined) => Promise<boolean>;

export const sendEnquiry: Mailer = async (enquiry, idempotencyKey) => {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !from) return false;

  const isQuote = enquiry.kind === "quote";
  const lines = [
    isQuote ? "New quotation enquiry" : "New website enquiry",
    "",
    `Full name: ${enquiry.name}`,
    `Business email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    ...(isQuote ? [
      `Company: ${enquiry.company}`,
      `Designation: ${enquiry.designation}`,
      `Required service: ${services.find((service) => service.slug === enquiry.service)?.title ?? "Other / to be discussed"}`,
      `Industry: ${industries.find((industry) => industry.slug === enquiry.industry)?.title ?? "Other / to be discussed"}`,
      `Project location: ${enquiry.location}`,
      `Estimated timeline: ${enquiry.timeline}`,
    ] : []),
    "", enquiry.message, "", "Privacy consent: provided",
  ];

  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": `perfect-engineering/${idempotencyKey}` } : {}),
    },
    body: JSON.stringify({
      from,
      to: [process.env.ENQUIRY_TO_EMAIL || company.email],
      reply_to: enquiry.email,
      subject: isQuote ? "Perfect Engineering · New quote request" : "Perfect Engineering · New contact enquiry",
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(9000),
    cache: "no-store",
  });
  if (!result.ok) return false;
  const body: unknown = await result.json();
  return Boolean(body && typeof body === "object" && "id" in body && typeof body.id === "string" && body.id.length > 0);
};

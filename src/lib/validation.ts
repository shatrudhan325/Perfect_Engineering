import { z } from "zod";
import { industries } from "@/data/industries";
import { services } from "@/data/services";

const serviceSlugs = services.map(({ slug }) => slug);
const industrySlugs = industries.map(({ slug }) => slug);
export const timelines = ["Within 1 month", "1–3 months", "3–6 months", "6+ months", "Still planning"] as const;
const requiredText = (name: string, limit = 120) => z.string().trim().min(1, `Enter ${name}.`).max(limit);
const optionalText = (limit: number) => z.string().trim().max(limit).optional();

export const enquirySchema = z.strictObject({
  kind: z.enum(["contact", "quote"]),
  name: requiredText("your full name", 100),
  company: optionalText(120),
  designation: optionalText(100),
  email: z.email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(35).refine((value) => {
    const length = value.replace(/\D/g, "").length;
    return /^\+?[\d\s().-]+$/.test(value) && length >= 7 && length <= 15;
  }, "Enter a valid phone number with 7 to 15 digits."),
  service: optionalText(80),
  industry: optionalText(80),
  location: optionalText(160),
  timeline: optionalText(40),
  message: z.string().trim().min(15, "Enter at least 15 characters.").max(3000, "Keep this under 3,000 characters."),
  consent: z.boolean().refine(Boolean, "Confirm that we may use your details to respond."),
  website: z.string().max(200).optional(),
}).superRefine((values, context) => {
  if (values.kind !== "quote") return;
  const requirements = [
    ["company", Boolean(values.company), "Enter your company name."],
    ["designation", Boolean(values.designation), "Enter your designation."],
    ["service", serviceSlugs.some((slug) => slug === values.service) || values.service === "other", "Choose a required service."],
    ["industry", industrySlugs.some((slug) => slug === values.industry) || values.industry === "other", "Choose an industry."],
    ["location", Boolean(values.location), "Enter the project location."],
    ["timeline", timelines.some((timeline) => timeline === values.timeline), "Choose a project timeline."],
  ] as const;
  for (const [path, valid, message] of requirements) {
    if (!valid) context.addIssue({ code: "custom", path: [path], message });
  }
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryKind = Enquiry["kind"];

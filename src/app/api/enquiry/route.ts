import { isIP } from "node:net";
import { createEnquiryHandler } from "@/lib/enquiry-handler";
import { sendEnquiry } from "@/lib/email";

export const runtime = "nodejs";

export const POST = createEnquiryHandler({
  send: sendEnquiry,
  getClientKey: (request) => {
    const header = process.env.VERCEL === "1" ? "x-forwarded-for" : process.env.ENQUIRY_TRUSTED_IP_HEADER;
    const ip = header ? request.headers.get(header)?.split(",")[0]?.trim() : undefined;
    return ip && isIP(ip) ? ip : "unidentified";
  },
});

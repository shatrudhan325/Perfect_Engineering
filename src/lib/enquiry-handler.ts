import { enquirySchema } from "./validation";
import type { Mailer } from "./email";

const hour = 60 * 60 * 1000;
const limit = 6;
const maxBytes = 24000;
const maxBuckets = 5000;

export function createEnquiryHandler({
  send, now = Date.now, getClientKey = () => "local",
}: {
  send: Mailer;
  now?: () => number;
  getClientKey?: (request: Request) => string;
}) {
  const attempts = new Map<string, { count: number; expires: number }>();
  let nextCleanup = 0;

  const reply = (body: object, status: number, headers?: HeadersInit) => Response.json(body, {
    status, headers: { "Cache-Control": "no-store", ...headers },
  });

  function reserveAttempt(request: Request) {
    const time = now();
    if (time >= nextCleanup) {
      for (const [key, value] of attempts) {
        if (value.expires <= time) attempts.delete(key);
      }
      nextCleanup = time + 60_000;
    }
    const key = getClientKey(request);
    const bucket = attempts.get(key);
    if (bucket && bucket.expires > time) {
      if (bucket.count >= limit) return Math.ceil((bucket.expires - time) / 1000);
      bucket.count += 1;
      return 0;
    }
    if (attempts.size >= maxBuckets && !bucket) return 60;
    attempts.set(key, { count: 1, expires: time + hour });
    return 0;
  }

  return async function handleEnquiry(request: Request) {
    const origin = request.headers.get("origin");
    const expectedOrigin = process.env.SITE_URL;
    const origins = [new URL(request.url).origin];
    if (expectedOrigin) {
      try { origins.push(new URL(expectedOrigin).origin); } catch {}
    }
    if ((origin && !origins.includes(origin)) || request.headers.get("sec-fetch-site") === "cross-site") {
      return reply({ message: "Please submit your enquiry from this website." }, 403);
    }
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return reply({ message: "This form requires a JSON request." }, 415);
    }
    if (Number(request.headers.get("content-length")) > maxBytes) {
      return reply({ message: "This enquiry is too large." }, 413);
    }

    let body: unknown;
    try {
      const reader = request.body?.getReader();
      const decoder = new TextDecoder("utf-8", { fatal: true });
      let bytes = 0;
      let text = "";
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > maxBytes) {
            await reader.cancel().catch(() => {});
            return reply({ message: "This enquiry is too large." }, 413);
          }
          text += decoder.decode(value, { stream: true });
        }
        text += decoder.decode();
      }
      body = JSON.parse(text);
    } catch {
      return reply({ message: "The submitted data could not be read." }, 400);
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fields = parsed.error.flatten().fieldErrors;
      return reply({ message: "Please check the highlighted fields.", fields }, 400);
    }
    if (parsed.data.website?.trim()) return reply({ message: "The enquiry could not be accepted." }, 400);

    const retryAfter = reserveAttempt(request);
    if (retryAfter) return reply({ message: "Too many enquiries. Try again later, or contact us by phone or email." }, 429, { "Retry-After": String(retryAfter) });

    const suppliedKey = request.headers.get("idempotency-key");
    const idempotencyKey = suppliedKey && /^[0-9a-f-]{36}$/i.test(suppliedKey) ? suppliedKey : undefined;
    try {
      if (await send(parsed.data, idempotencyKey)) return reply({ success: true }, 200);
    } catch {}
    return reply({ message: "We couldn’t send your enquiry. Try again or contact us directly by phone or email." }, 503);
  };
}

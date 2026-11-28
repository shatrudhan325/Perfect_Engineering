import assert from "node:assert/strict";
import { test } from "node:test";
import { createEnquiryHandler } from "../src/lib/enquiry-handler";
import { sendEnquiry } from "../src/lib/email";

const contact = {
  kind: "contact", name: "Priya Sharma", email: "test@example.com", phone: "+91 90000 01111",
  message: "Please discuss fabrication requirements with our project team.", consent: true,
};

function request(body: unknown = contact, headers: Record<string, string> = {}) {
  return new Request("https://engineering.example/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("enquiry returns success only after the mailer accepts the message", async () => {
  const key = "820ba0dd-e5ed-478c-aba4-1d4943af9950";
  const post = createEnquiryHandler({ send: async (message, id) => {
    assert.equal(message.email, contact.email);
    assert.equal(id, key);
    return true;
  } });
  const response = await post(request(contact, { "Idempotency-Key": key }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });

  for (const send of [async () => false, async () => { throw new Error("private provider detail"); }]) {
    const failure = await createEnquiryHandler({ send })(request());
    assert.equal(failure.status, 503);
    assert.doesNotMatch(await failure.text(), /private provider detail/);
  }
});

test("enquiry rejects cross-origin, malformed, oversized, invalid and honeypot submissions", async () => {
  const post = createEnquiryHandler({ send: async () => { assert.fail("Mail should not be called"); } });
  assert.equal((await post(request(contact, { Origin: "https://unknown.example" }))).status, 403);
  assert.equal((await post(request(contact, { "Content-Type": "text/plain" }))).status, 415);
  assert.equal((await post(new Request("https://engineering.example/api/enquiry", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: "[",
  }))).status, 400);
  assert.equal((await post(request({ ...contact, message: "x".repeat(25_000) }))).status, 413);
  assert.equal((await post(request({ ...contact, website: "https://bot.example" }))).status, 400);
  const invalid = await post(request({ ...contact, consent: false }));
  assert.equal(invalid.status, 400);
  assert.ok((await invalid.json()).fields.consent);
});

test("enquiry rate limit is bounded per client, supports concurrent requests and recovers", async () => {
  let time = 10;
  const post = createEnquiryHandler({
    send: async () => true, now: () => time, getClientKey: (incoming) => incoming.headers.get("X-Test-Client") ?? "one",
  });
  const burst = await Promise.all(Array.from({ length: 7 }, () => post(request())));
  assert.equal(burst.filter((response) => response.status === 200).length, 6);
  assert.equal(burst.find((response) => response.status === 429)?.headers.get("Retry-After"), "3600");
  assert.equal((await post(request(contact, { "X-Test-Client": "two" }))).status, 200);
  time += 3600 * 1000;
  assert.equal((await post(request())).status, 200);
});

test("Resend adapter sends plain text and requires a successful provider response with an email ID", async (t) => {
  const originalKey = process.env.RESEND_API_KEY;
  const originalFrom = process.env.ENQUIRY_FROM_EMAIL;
  const originalRecipient = process.env.ENQUIRY_TO_EMAIL;
  t.after(() => {
    for (const [name, value] of Object.entries({ RESEND_API_KEY: originalKey, ENQUIRY_FROM_EMAIL: originalFrom, ENQUIRY_TO_EMAIL: originalRecipient })) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  process.env.RESEND_API_KEY = "test-only";
  process.env.ENQUIRY_FROM_EMAIL = "web@engineering.example";
  delete process.env.ENQUIRY_TO_EMAIL;
  let providerResponse: unknown = { id: "resend-123" };
  t.mock.method(globalThis, "fetch", async (url: string, options: RequestInit) => {
    assert.equal(url, "https://api.resend.com/emails");
    const payload = JSON.parse(String(options.body));
    assert.equal(payload.reply_to, contact.email);
    assert.equal(payload.to[0], "perfectengineering039@gmail.com");
    assert.match(payload.text, /<sample>/);
    assert.equal(payload.html, undefined);
    return Response.json(providerResponse);
  });

  const message = { ...contact, kind: "contact" as const, message: "<sample> format should be sent as text." };
  assert.equal(await sendEnquiry(message, undefined), true);
  providerResponse = { status: "unexpected" };
  assert.equal(await sendEnquiry(message, undefined), false);
  delete process.env.RESEND_API_KEY;
  assert.equal(await sendEnquiry(message, undefined), false);
});

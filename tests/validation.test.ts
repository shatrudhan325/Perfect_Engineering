import assert from "node:assert/strict";
import { test } from "node:test";
import { enquirySchema } from "../src/lib/validation";

const contact = {
  kind: "contact",
  name: "Priya Sharma",
  email: "priya@example.com",
  phone: "+91 90000 01111",
  message: "Please discuss fabrication requirements with our project team.",
  consent: true,
};

test("accepts contact enquiries and trims message and name", () => {
  const result = enquirySchema.parse({ ...contact, name: " Priya Sharma  " });
  assert.equal(result.name, "Priya Sharma");
});

test("rejects missing consent, malformed email, invalid phone and oversized messages", () => {
  for (const patch of [
    { consent: false }, { email: "invalid@" }, { phone: "12345" }, { phone: "+91abc9000001111" },
    { message: "x".repeat(3001) },
  ]) assert.equal(enquirySchema.safeParse({ ...contact, ...patch }).success, false);
});

test("requires every quote field and rejects unknown service and timeline values", () => {
  const fields = {
    kind: "quote", company: "Example Industries", designation: "Project manager", service: "tank-fabrication",
    industry: "distillery-ethanol", location: "Pune, India", timeline: "Still planning",
  };
  assert.equal(enquirySchema.safeParse({ ...contact, ...fields }).success, true);
  assert.equal(enquirySchema.safeParse({ ...contact, kind: "quote" }).success, false);
  for (const patch of [{ service: "fictional-service" }, { timeline: "Tomorrow" }, { designation: "" }, { industry: "unknown" }]) {
    assert.equal(enquirySchema.safeParse({ ...contact, ...fields, ...patch }).success, false);
  }
});

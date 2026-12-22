import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route";
import { types, fields } from "../src/data/enquiry";
const example = {
  name: "Test User",
  email: "user@example.org",
  type: "Other",
  message: "Hello",
};
function send(data: unknown, ip = "test") {
  return POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-vercel-forwarded-for": ip,
      },
      body: JSON.stringify(data),
    }),
  );
}
test("contact route", async (t) => {
  delete process.env.CONTACT_FROM;
  delete process.env.CONTACT_TO;
  delete process.env.RESEND_API_KEY;
  assert.equal((await send(example)).status, 503);
  for (const [key, value] of Object.entries({
    website: "spam",
    email: "a@b.co\r\nBCC: injected",
    name: " ",
    type: "unknown",
    message: "x".repeat(4001),
  })) {
    assert.equal((await send({ ...example, [key]: value }, key)).status, 400);
  }
  assert.equal(
    (await send({ ...example, message: "x".repeat(65000) })).status,
    413,
  );
  process.env.CONTACT_FROM = "sender@example.org";
  process.env.RESEND_API_KEY = "mock";
  let status = 200;
  const mock = t.mock.method(globalThis, "fetch", async () =>
    Response.json(status === 200 ? { id: "accepted" } : { error: "blocked" }, {
      status,
    }),
  );
  for (const type of types) {
    const data = {
      ...example,
      type,
      ...Object.fromEntries(
        fields(type)
          .filter((f) => !(f.name in example))
          .map((f) => [f.name, f.options?.[0] ?? "sample"]),
      ),
    };
    assert.equal((await send(data, type)).status, 202);
    const payload = JSON.parse(
      String(mock.mock.calls.at(-1)!.arguments[1]?.body),
    );
    assert.deepEqual(payload.to, ["mahingarodin@gmail.com"]);
    assert.equal(payload.reply_to, example.email);
    assert.ok(payload.text.includes(type));
    if (type !== types[4] && type !== types[5] && type !== types[6])
      assert.equal((await send({ ...example, type }, type)).status, 400);
  }
  status = 403;
  assert.equal((await send(example)).status, 502);
  mock.mock.mockImplementation(async () => {
    throw new Error("offline");
  });
  assert.equal((await send(example)).status, 502);
  for (let i = 0; i < 5; i++)
    assert.equal((await send(example, "limit")).status, 502);
  assert.equal((await send(example, "limit")).status, 429);
});

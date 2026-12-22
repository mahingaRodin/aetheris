import { validate } from "@/data/enquiry";
import { siteConfig } from "@/data/site";
// Per warm instance. Add a deployment-wide limit at the Vercel firewall.
const attempts = new Map<string, { count: number; until: number }>();
function limited(ip: string) {
  const now = Date.now();
  for (const [key, v] of attempts) if (v.until <= now) attempts.delete(key);
  const entry = attempts.get(ip) ?? { count: 0, until: now + 600000 };
  if (attempts.size >= 5000 || ++entry.count > 5) return true;
  attempts.set(ip, entry);
  return false;
}
const fail = (status: number) => Response.json({ accepted: false }, { status });
export async function POST(req: Request) {
  const h = req.headers;
  if (h.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (h.get("sec-fetch-site") === "cross-site") return fail(403);
  if (limited(h.get("x-vercel-forwarded-for") ?? "local")) return fail(429);
  const size = Number(h.get("content-length"));
  if (size > 64000) return fail(413);
  let message;
  try {
    const reader = req.body?.getReader();
    if (!reader) return fail(400);
    const decoder = new TextDecoder();
    let body = "",
      bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((bytes += value.length) > 64000) {
        await reader.cancel();
        return fail(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    message = validate(JSON.parse(body + decoder.decode()));
  } catch {
    return fail(400);
  }
  if (!message) return fail(400);
  const {
    RESEND_API_KEY: key,
    CONTACT_FROM: from,
    CONTACT_TO: to,
  } = process.env;
  if (!key || !from) return fail(503);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...message, from, to: [to || siteConfig.email] }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok || !(await result.json()).id) return fail(502);
    return Response.json({ accepted: true }, { status: 202 });
  } catch {
    return fail(502);
  }
}

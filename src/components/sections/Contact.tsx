"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { fields, types, validate } from "@/data/enquiry";
import { plans, services } from "@/data/commerce";
import { siteConfig as profile } from "@/data/site";
import { trackEvent } from "@/components/Tracking";
export function Contact({ enabled }: { enabled: boolean }) {
  const [type, setType] = useState(types[0]);
  const [choice, setChoice] = useState("");
  const [status, setStatus] = useState("");
  const [draft, setDraft] = useState("");
  const started = useRef(false);

  function choose(next: string, value = "") {
    setType(next);
    setChoice(value);
    setStatus("");
    setDraft("");
  }
  useEffect(() => {
    function select(slug?: string, plan?: string) {
      const s = services.find((item) => item.slug === slug);
      if (s) choose(types[0], s.title);
      const p = plans.find((item) => item.name === plan);
      if (p) choose(types[1], p.name + " — $" + p.price + "/month");
    }
    function click(e: MouseEvent) {
      const a = (e.target as Element).closest<HTMLElement>(
        "[data-service],[data-plan]",
      );
      if (a) select(a.dataset.service, a.dataset.plan);
    }
    const slug = new URLSearchParams(location.search).get("service");
    if (slug) select(slug);
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const raw = Object.fromEntries(new FormData(el));
    const message = validate(raw);
    if (!message) {
      setStatus(
        "Check your email address and complete the required fields with more than just spaces.",
      );
      return;
    }
    const url =
      "mailto:" +
      profile.email +
      "?subject=" +
      encodeURIComponent(message.subject) +
      "&body=" +
      encodeURIComponent(message.text);
    if (!enabled) {
      setDraft(url);
      setStatus(
        "Finish sending in your email app. If it doesn’t open, use the direct email link.",
      );
      location.href = url;
      return;
    }
    setStatus("Sending…");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(raw),
      });
      if (r.status !== 202 || !(await r.json()).accepted) {
        setStatus(
          r.status === 429
            ? "Too many attempts. Please wait ten minutes or email me directly."
            : "I couldn’t confirm your submission. Please try again or email me directly.",
        );
        setDraft(url);
        trackEvent("contact_form_failed");
        return;
      }
      el.reset();
      choose(types[0]);
      started.current = false;
      setStatus(
        "Thanks! The email service accepted your enquiry for delivery.",
      );
      trackEvent("contact_form_submitted");
      if (type.endsWith("Employment")) trackEvent("employment_enquiry");
      else if (type === types[0]) trackEvent("freelance_enquiry");
      else if (type === types[1]) trackEvent("maintenance_enquiry");
    } catch {
      setDraft(url);
      setStatus(
        "Connection interrupted. Please check your connection or use email.",
      );
      trackEvent("contact_form_failed");
    }
  }
  const busy = status === "Sending…";
  const topic = choice || (type === types[0] ? "a project" : type);
  const whatsapp =
    "https://wa.me/" +
    profile.whatsapp +
    "?text=" +
    encodeURIComponent(
      "Hi Rodin, I found your portfolio and would like to discuss " +
        topic +
        ". Could we talk about next steps?",
    );
  return (
    <section id="contact" className="block-space bg-section">
      <div className="container-aetheris">
        <h2 className="heading">
          Let’s Work <span>Together</span>
        </h2>
        <p className="intro">
          Have a project in mind, need technical support or want to discuss an
          engineering opportunity? Tell me a little about what you’re working
          on.
        </p>
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] items-start">
          <div className="grid gap-5">
            <article className="panel">
              <h3>I have a project</h3>
              <p className="my-4">
                Need an API, a deployment or someone to maintain your servers?
              </p>
              <a
                className="action"
                href="#enquiry"
                onClick={() => choose(types[0])}
              >
                Discuss My Project
              </a>
            </article>
            <article className="panel">
              <h3>I’m hiring an engineer</h3>
              <p className="my-4">
                Looking for a backend or DevOps engineer to join your team?
              </p>
              <div className="flex flex-wrap gap-4 text-primary text-sm mb-5">
                <Link href="/#trajectory">View Experience</Link>
                {profile.cv && (
                  <a download href={profile.cv}>
                    Download CV ↓
                  </a>
                )}
              </div>
              <a
                className="action"
                href="#enquiry"
                onClick={() => choose(types[2])}
              >
                Contact Rodin
              </a>
            </article>
            <div className="flex flex-wrap gap-4 text-primary break-all">
              <a href={"mailto:" + profile.email}>{profile.email}</a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
              <a href={"tel:+" + profile.whatsapp}>Call +{profile.whatsapp}</a>
              {profile.socials.slice(0, 2).map((s) => (
                <a key={s.label} href={s.href}>
                  {s.label} ↗
                </a>
              ))}
            </div>
            {profile.booking && (
              <div>
                <p>
                  A short conversation about your project or engineering
                  opportunity.
                </p>
                <a
                  className="action"
                  data-event="booking_clicked"
                  href={profile.booking}
                >
                  Book a 20-Minute Introduction Call
                </a>
              </div>
            )}
          </div>
          <form
            id="enquiry"
            method="post"
            action="/api/contact"

            onSubmit={submit}
            onChange={() => {
              setDraft("");
              setStatus("");
              if (!started.current) {
                started.current = true;
                trackEvent("contact_form_started");
              }
            }}
            className="panel min-w-0"
          >
            <h3>Send an enquiry</h3>
            <p className="my-4 text-sm">
              {enabled
                ? "Your message goes directly to my inbox."
                : "This form prepares a draft for your email app. You’ll send it there."}{" "}
              Fields marked * are required.
            </p>
            <fieldset
              disabled={busy}
              className="grid min-w-0 gap-5 sm:grid-cols-2"
            >
              <input
                type="text"
                name="website"
                tabIndex={-1}
                hidden
                autoComplete="off"
                aria-label="Leave empty"
              />
              {fields(type).map((f) => {
                const props = { name: f.name, required: !f.optional };
                const preset = f.name === "plan" || f.name === "service";
                return (
                  <label
                    key={f.name}
                    className={
                      "min-w-0 text-sm text-foreground " +
                      (f.long || preset ? "sm:col-span-2" : "")
                    }
                  >
                    {f.label}
                    {f.optional ? " (optional)" : " *"}
                    {f.options ? (
                      <select
                        {...props}
                        value={
                          f.name === "type" ? type : preset ? choice : undefined
                        }
                        onChange={(e) => {
                          if (f.name === "type") choose(e.target.value);
                          else if (preset) setChoice(e.target.value);
                        }}
                      >
                        {f.name !== "type" && (
                          <option value="">Select an option</option>
                        )}
                        {f.options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : f.long ? (
                      <textarea {...props} rows={4} maxLength={4000} />
                    ) : (
                      <input
                        {...props}
                        autoComplete={
                          f.name === "company"
                            ? "organization"
                            : f.name === "name" || f.name === "email"
                              ? f.name
                              : "off"
                        }
                        type={f.name === "email" ? "email" : "text"}
                        maxLength={200}
                      />
                    )}
                  </label>
                );
              })}
              <button className="action solid sm:col-span-2" disabled={busy}>
                {busy
                  ? "Sending…"
                  : enabled
                    ? "Send Enquiry"
                    : "Open Email Draft"}
              </button>
            </fieldset>
            <p role="status" className="mt-3">
              {status}
            </p>
            {draft && (
              <a href={draft} className="text-primary underline">
                Open draft in email app
              </a>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

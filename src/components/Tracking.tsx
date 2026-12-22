"use client";
import { useEffect } from "react";
import { Analytics, track } from "@vercel/analytics/react";
const enabled = process.env.NEXT_PUBLIC_ANALYTICS === "true";
export function trackEvent(name: string) {
  if (!enabled) return;
  try {
    const params = new URLSearchParams(location.search);
    const campaign: Record<string, string> = {};
    for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
      const v = params.get(key);
      if (v && /^[a-z0-9_-]{1,50}$/i.test(v)) campaign[key] = v;
    }
    track(name, campaign);
  } catch {
    /* Optional telemetry must never interrupt navigation. */
  }
}
export function Tracking() {
  useEffect(() => {
    if (!enabled) return;
    function click(e: MouseEvent) {
      const el = (e.target as Element).closest<HTMLElement>("a,summary,button");
      if (!el) return;
      const link = el.getAttribute("href") || "";
      const name =
        el.dataset.event ||
        (el.dataset.service
          ? "service_selected"
          : el.dataset.plan
            ? "pricing_plan_selected"
            : el.hasAttribute("download") && link.includes("/resume/")
              ? "cv_download"
              : link.startsWith("mailto:")
                ? "email_clicked"
                : link.includes("github.com")
                  ? "github_clicked"
                  : link.includes("linkedin.com")
                    ? "linkedin_clicked"
                    : link.includes("wa.me")
                      ? "whatsapp_clicked"
                      : el.closest("#home") && link === "#projects"
                        ? "hero_projects_click"
                        : el.closest("#home") && link === "#contact"
                          ? "hero_hire_click"
                          : "");
      if (name) trackEvent(name);
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return enabled ? (
    <Analytics
      beforeSend={(event) => ({ ...event, url: event.url.split(/[?#]/)[0] })}
    />
  ) : null;
}

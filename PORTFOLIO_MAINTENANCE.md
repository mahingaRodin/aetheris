# Maintaining Rodin’s portfolio

Use npm and the existing lockfile. Run `npm ci` on a clean checkout, then `npm run dev`. Check `npm run lint`, `npx tsc --noEmit`, `npx tsx --test tests/contact.test.ts` and `npm run build` before release. The endpoint test uses mocked HTTP. It never needs real credentials.

## Contact and deployment

1. Create a [Resend API key](https://resend.com/api-keys) with sending permission and [verify a domain](https://resend.com/domains) you control. Use a sender on that domain. For a private test only, Resend's onboarding sender can send to your Resend account address.
2. Copy `.env.example` to ignored `.env.local` for development. Add the same server-only variables to the appropriate Vercel environment. Set `RESEND_API_KEY` and `CONTACT_FROM` (e.g. a mailbox on your verified domain). Optional `CONTACT_TO` defaults to the address in `src/data/site.ts`. Never use a NEXT_PUBLIC prefix for credentials.
3. Restart locally or rebuild on Vercel after changing configuration. The form mode is set at build time. Without both values the form opens a prefilled email draft. The visitor must send it. Long drafts may exceed mail client limits. Direct email, WhatsApp and phone links work independently.
4. On an authorized preview send one enquiry from a different email, confirm receipt in Gmail, check Reply-To, then review Resend delivery events. A provider ID confirms acceptance only. A bounce may happen later. The application stores no enquiry database. The email provider and destination mailbox process the message.
5. The route validates allowed fields and sizes, checks a hidden spam field, rejects cross-site browser POSTs and limits attempts to five per ten minutes per IP per warm instance. Counters reset on cold starts and local traffic shares one bucket. For deployment-wide protection, configure a Vercel Firewall rate rule for POST /api/contact. Test 429 and provider errors without sending real spam.

## Content

- `src/data/site.ts` holds the headline, role, location, timezone, availability, social links, canonical origin and WhatsApp digits with country code. Set booking to an approved HTTPS Calendly or Cal.com URL to show the introduction call. Update availability copy in the FAQ if circumstances change.
- Replace `public/resume/rodin-mahinga-cv.pdf` with an approved PDF or change `cv` to another local PDF. An empty string hides downloads. The revised file includes private reference contacts as requested. Anyone with the PDF can read them. Older resume URLs remain accessible. Check permission before release. Referee details are absent from page content and analytics.
- `src/data/commerce.ts` contains services, USD prices, plan limits, FAQ and pricing notes. Maintenance starts at the first plan price. Keep service slugs stable and use an existing project ID for each related case study. Update icons in Commerce.tsx if reordering. `src/data/enquiry.ts` shares form fields and validation with the API.
- Edit projects, timeline, skills and certificates in their corresponding modules under `src/data`. The first four projects appear on Home. All eight appear on /projects. Before adding a standalone DevOps study, supply a public repository or sanitized demo, architecture, contribution, deployment steps and verifiable health checks. Remove IPs, credentials and private infrastructure details. The current DevOps filter uses Ingoboka and the POS deployment.
- Add only approved quotes to `src/data/testimonials.ts` with id, name, role, company, quote and optional local avatarImage and linkedin URL. The section stays hidden when empty.
- Enable Web Analytics in Vercel, set `NEXT_PUBLIC_ANALYTICS=true` and rebuild to opt in. Verify custom event availability for your plan. Tracking.tsx strips URL query and fragment and limits campaign fields to utm_source, utm_medium and utm_campaign from the current page. Use short non-personal campaign codes. No form values enter events. Keep disabled if not needed.

## Evidence and editorial decisions

The supplied revised CV supersedes conflicting dates in older files. Loxotech and RTB overlap in April 2025–April 2026. EchoSols is a separate role. WithinTech was a completed school program. Aphezis is omitted by request. Unsubstantiated counts, performance percentages and unverified endorsements are excluded from page copy. The supplied PDF remains unchanged. The public Ingoboka demo represents a hackathon project. No commercial operation is implied.

Checked public source destinations under [mahingaRodin](https://github.com/mahingaRodin) returned HTTP 200. Review them again before release.

- [Ingoboka-api-v1](https://github.com/mahingaRodin/Ingoboka-api-v1)
- [multi-tenant-pos-api](https://github.com/mahingaRodin/multi-tenant-pos-api)
- [epiguard-microservices-be](https://github.com/mahingaRodin/epiguard-microservices-be)
- [rwanda-water-meter-readiing-system](https://github.com/mahingaRodin/rwanda-water-meter-readiing-system)
- [FaceLocking.v2](https://github.com/mahingaRodin/FaceLocking.v2)
- [PocketPilot-Fe](https://github.com/mahingaRodin/PocketPilot-Fe)
- [Solubility-Predictor](https://github.com/mahingaRodin/Solubility-Predictor)
- [cyber-maze-security-lab](https://github.com/mahingaRodin/cyber-maze-security-lab)
- [mutli-tenant-pos-fe](https://github.com/mahingaRodin/mutli-tenant-pos-fe)
- [epiguard-micorservice-ai](https://github.com/mahingaRodin/epiguard-micorservice-ai)
- [Ingoboka demo](https://ingoboka-platform.vercel.app/)

The former Ingoboka frontend link returned 404 and the HTTP POS demo did not respond. LinkedIn blocked automated checks (999). The existing LinkedIn destination is retained. Confirm it manually before release.

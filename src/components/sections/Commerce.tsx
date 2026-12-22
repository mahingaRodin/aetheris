import {
  Blocks,
  CloudUpload,
  Workflow,
  Server,
  PanelsTopLeft,
  BrainCircuit,
} from "lucide-react";
import Link from "next/link";
import {
  services,
  plans,
  faq,
  priceNote,
  supportNote,
  monthly,
} from "@/data/commerce";
const icons = [
  Blocks,
  CloudUpload,
  Workflow,
  Server,
  PanelsTopLeft,
  BrainCircuit,
];
export function ServiceCard({
  service: s,
  detail = false,
  standalone = false,
}: {
  standalone?: boolean;
  service: (typeof services)[number];
  detail?: boolean;
}) {
  const Icon = icons[services.indexOf(s)] ?? Blocks;
  return (
    <article className="panel flex flex-col gap-5">
      <Icon className="text-primary" size={30} strokeWidth={1.5} />
      {!detail && <h3>{s.title}</h3>}
      <p>{s.solution}</p>
      <ul>
        {s.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {s.tech.map((t) => (
          <span
            key={t}
            className="rounded-md border px-2 py-1 font-mono text-xs"
          >
            {t}
          </span>
        ))}
      </div>
      <p className="mt-auto text-foreground">
        From <strong className="text-2xl text-primary">${s.price}</strong>
        {monthly(s.slug) && "/month"} USD
      </p>
      <a
        className="action"
        data-service={s.slug}
        href={
          detail || standalone ? "/?service=" + s.slug + "#contact" : "#contact"
        }
      >
        {s.cta}
      </a>
      {!detail && (
        <Link
          className="text-primary text-sm text-center"
          href={"/services/" + s.slug}
          aria-label={"Service details → " + s.title}
        >
          Service details →
        </Link>
      )}
      {monthly(s.slug) && (
        <a
          className="text-center text-sm underline"
          href={detail || standalone ? "/#pricing" : "#pricing"}
        >
          Compare monthly plans
        </a>
      )}
    </article>
  );
}
export function Services({ detail = false }: { detail?: boolean }) {
  return (
    <section id="services" className="container-aetheris block-space">
      <h2 className="heading">
        How I Can <span>Help</span>
      </h2>
      <p className="intro">
        Launching an application, improving an existing backend or looking for
        ongoing support? Choose a service to start a conversation.
      </p>
      <div className="cards">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} standalone={detail} />
        ))}
      </div>
      <p className="note">{priceNote}</p>
    </section>
  );
}
export function Pricing() {
  return (
    <section id="pricing" className="container-aetheris block-space">
      <h2 className="heading">
        Ongoing <span>Technical Support</span>
      </h2>
      <p className="intro">
        Scheduled help for teams that need infrastructure support without a
        full-time hire.
      </p>
      <div className="cards">
        {plans.map((p) => (
          <article
            key={p.name}
            className={
              "panel flex flex-col gap-5 " +
              (p.name === "Growth"
                ? "gold-panel ring-1 ring-primary recommended"
                : "")
            }
          >
            <h3>{p.name}</h3>
            <p className="xl:min-h-20">
              {p.name === "Growth" ? "Recommended for growing teams. " : null}
              {p.description}
            </p>
            <p>
              <strong className="text-4xl text-primary">${p.price}</strong> USD
              / month
            </p>
            <ul>
              <li>{p.apps}</li>
              <li>{p.hours} engineering hours</li>
              <li>Uptime and SSL monitoring</li>
              <li>Backup verification</li>
              <li>Monthly report</li>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <a
              className={
                "action mt-auto " + (p.name === "Growth" ? "solid" : "")
              }
              data-plan={p.name}
              href="#contact"
            >
              {p.name === "Agency"
                ? "Discuss Agency Support"
                : "Choose " + p.name}
            </a>
          </article>
        ))}
      </div>
      <p className="note">{supportNote}</p>
    </section>
  );
}
export function FAQ({ items = faq }: { items?: string[][] }) {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 block-space">
      <h2 className="heading mb-8">
        Frequently Asked <span>Questions</span>
      </h2>
      {items.map(([q, a]) => (
        <details key={q} className="border-b py-2">
          <summary className="py-4 font-semibold">{q}</summary>
          <p className="pb-5 text-muted">{a}</p>
        </details>
      ))}
    </section>
  );
}

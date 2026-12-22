import { notFound } from "next/navigation";
import Link from "next/link";
import {
  services,
  priceNote,
  supportNote,
  monthly,
  faq,
} from "@/data/commerce";
import { projects } from "@/data/projects";
import { ServiceCard, FAQ } from "@/components/sections/Commerce";
import { siteConfig } from "@/data/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await lookup(props);
  const title = s.title + " | Rodin Mahinga";
  const url = "/services/" + s.slug;
  return {
    title,
    description: s.solution,
    alternates: { canonical: url },
    openGraph: { title, description: s.solution, url },
  };
}
export default async function ServicePage(props: Props) {
  const s = await lookup(props);
  const project = projects.find((p) => p.id === s.project);
  return (
    <main className="container-aetheris py-12">
      <Link href="/#services" className="text-primary font-mono">
        ← {siteConfig.brand} / Services
      </Link>
      <div className="grid gap-10 lg:grid-cols-2 block-space">
        <div>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-gold-gradient">
            {s.title}
          </h1>
          <p className="intro">{s.problem}</p>
          {project && (
            <>
              <h2 className="text-xl font-bold">Related project</h2>
              <p className="my-4 text-muted">{project.description}</p>
              <Link href={"/projects#" + project.id} className="text-primary">
                {project.title} →
              </Link>
            </>
          )}
          <p className="note">
            {priceNote} {monthly(s.slug) && supportNote}
          </p>
        </div>
        <ServiceCard service={s} detail />
      </div>
      <FAQ items={[[s.question, s.answer], faq[4], faq[7]]} />
    </main>
  );
}

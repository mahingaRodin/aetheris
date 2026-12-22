import Image from "next/image";
import { testimonials } from "@/data/testimonials";
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="container-aetheris block-space">
      <h2 className="heading mb-8">Testimonials</h2>
      <div className="cards">
        {testimonials.map((t) => (
          <figure className="panel" key={t.id}>
            <blockquote>{t.quote}</blockquote>
            <figcaption className="mt-4">
              {t.avatarImage && (
                <Image alt="" src={t.avatarImage} width={48} height={48} />
              )}
              {t.linkedin ? (
                <a className="text-primary" href={t.linkedin}>
                  {t.name}
                </a>
              ) : (
                t.name
              )}{" "}
              · {t.role}, {t.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

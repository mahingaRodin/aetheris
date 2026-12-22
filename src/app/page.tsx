import { HomePage } from "@/components/HomePage";
import { siteConfig as profile } from "@/data/site";
import { services } from "@/data/commerce";
export default function Page() {
  const person = {
    "@type": "Person",
    "@id": profile.url + "/#rodin",
    name: profile.name,
    alternateName: "Uwonkunda Mahinga Rodin",
    jobTitle: profile.role,
    url: profile.url,
    sameAs: profile.socials.map((s) => s.href),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kigali",
      addressCountry: "RW",
    },
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      { "@type": "WebSite", name: profile.name, url: profile.url },
      ...services.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.solution,
        url: profile.url + "/services/" + s.slug,
        provider: { "@id": person["@id"] },
      })),
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <HomePage
        enabled={!!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}
      />
    </>
  );
}

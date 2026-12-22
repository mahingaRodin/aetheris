import { services } from "@/data/commerce";
import { siteConfig } from "@/data/site";
export default function sitemap() {
  return [
    "",
    "/services",
    "/projects",
    "/contact",
    ...services.map((s) => "/services/" + s.slug),
  ].map((path) => ({ url: siteConfig.url + path }));
}

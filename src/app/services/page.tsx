import { Services } from "@/components/sections/Commerce";
import Link from "next/link";
export const metadata = {
  title: "Services | Rodin Mahinga",
  alternates: { canonical: "/services" },
};
export default function Page() {
  return (
    <main>
      <div className="container-aetheris pt-9">
        <Link className="text-primary font-mono" href="/#services">
          ← RODIN / Home
        </Link>
        <h1 className="sr-only">Services · Rodin Mahinga</h1>
      </div>
      <Services detail />
    </main>
  );
}

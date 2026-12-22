import { Projects } from "@/components/sections/Projects";
import Link from "next/link";
export const metadata = {
  title: "Projects | Rodin Mahinga",
  alternates: { canonical: "/projects" },
};
export default function Page() {
  return (
    <main>
      <div className="container-aetheris pt-9">
        <Link className="text-primary font-mono" href="/#projects">
          ← RODIN / Home
        </Link>
        <h1 className="sr-only">Projects · Rodin Mahinga</h1>
      </div>
      <Projects all />
    </main>
  );
}

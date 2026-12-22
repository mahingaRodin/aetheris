import { Contact } from "@/components/sections/Contact";
import Link from "next/link";
export const metadata = {
  title: "Contact | Rodin Mahinga",
  alternates: { canonical: "/contact" },
};
export default function Page() {
  return (
    <main>
      <div className="container-aetheris pt-9">
        <Link className="text-primary font-mono" href="/#contact">
          ← RODIN / Home
        </Link>
        <h1 className="sr-only">Contact · Rodin Mahinga</h1>
      </div>
      <Contact
        enabled={!!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}
      />
    </main>
  );
}

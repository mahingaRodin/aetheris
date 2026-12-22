import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { Tracking } from "@/components/Tracking";
import { siteConfig } from "@/data/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const title = "Rodin Mahinga | Backend & DevOps Engineer in Rwanda";
const description =
  "Rodin Mahinga is a backend and DevOps engineer based in Kigali, Rwanda, offering API development, Docker deployments, CI/CD automation and cloud infrastructure support worldwide.";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  keywords: [
    "Rodin Mahinga",
    "Uwonkunda Mahinga Rodin",
    "Backend Engineer",
    "DevOps",
    "Azure",
    "Machine Learning",
    "Kigali",
    "Rwanda Coding Academy",
    "Spring Boot",
    "portfolio",
  ],
  authors: [{ name: "Rodin Mahinga" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/rodin-favicon.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [{ url: "/brand/rodin-favicon.png", type: "image/png" }],
    shortcut: ["/favicon.svg"],
  },
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${inter.variable} ${jetbrains.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
        <Tracking />
      </body>
    </html>
  );
}

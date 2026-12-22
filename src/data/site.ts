import type { SiteConfig, NavLink } from "@/types";

export const siteConfig: SiteConfig = {
  brand: "RODIN",
  name: "Rodin Mahinga",
  role: "Backend & DevOps Engineer",
  url: "https://rodinportfolio.vercel.app",
  location: "Kigali, Rwanda",
  timezone: "UTC+2",
  availability: "Available for remote contracts and full-time opportunities",
  headline: "I build, deploy and maintain software that businesses depend on.",
  subheadline:
    "I'm a backend and DevOps engineer based in Kigali, Rwanda. I help startups, software agencies and development teams build reliable APIs, automate deployments and manage cloud infrastructure.",
  cv: "/resume/rodin-mahinga-cv.pdf",
  booking: "",
  whatsapp: "250794415318",
  ctaPrimary: { label: "Work With Me", href: "#contact" },
  ctaSecondary: { label: "View My Projects", href: "#projects" },
  email: "mahingarodin@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/mahingaRodin" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/m-rodin-1b21a9375/",
    },
    { label: "X", href: "https://x.com/rodin9878" },
  ],
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#trajectory" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "APIs", label: "Backend engineering" },
  { value: "CI/CD", label: "Deployment automation" },
  { value: "Cloud", label: "Linux infrastructure" },
  { value: "AI", label: "Model integration" },
];
export const aboutContent = {
  eyebrow: siteConfig.name,
  philosophy: "Precision in code, autonomy in action.",
  body: "I'm Rodin. I work on the software behind products, from microinsurance platforms and multi-tenant retail systems to computer vision services. I like following a feature all the way from its first database table to the server where it runs.",
  pillars: [
    {
      title: "Backend Engineering",
      description:
        "I design REST APIs, authentication and payment integrations with Spring Boot, FastAPI, PostgreSQL and Redis.",
    },
    {
      title: "DevOps & Infrastructure",
      description:
        "I set up Linux servers, package services with Docker and automate builds and deployments.",
    },
    {
      title: "AI Integration",
      description:
        "I connect Python models to applications, including computer vision pipelines that read water meters.",
    },
  ],
  portraitImage: "/profile/rodin_cp.png",
  location: siteConfig.location,
  organizations: siteConfig.timezone,
};

export const plans = [
  {
    name: "Starter",
    price: 100,
    description: "Founders running one small application.",
    apps: "1 application",
    hours: 2,
    features: [
      "Limited deployment help",
      "No CI/CD maintenance",
      "No infrastructure optimization",
    ],
  },
  {
    name: "Growth",
    price: 200,
    description: "Teams releasing regularly across applications.",
    apps: "Up to 2 applications",
    hours: 4,
    features: [
      "Scheduled deployment help",
      "CI/CD maintenance",
      "Limited infrastructure optimization",
    ],
  },
  {
    name: "Agency",
    price: 300,
    description: "Agencies managing multiple client applications.",
    apps: "Up to 3 applications",
    hours: 6,
    features: [
      "Scheduled deployment help",
      "CI/CD maintenance",
      "Infrastructure optimization",
    ],
  },
];
export const services = [
  {
    slug: "backend-development",
    title: "Backend & API Development",
    price: 150,
    cta: "Discuss Your Backend",
    problem:
      "Your app needs a dependable way to share data across clients and external services.",
    solution:
      "I design API contracts, model your data and implement access controls around each workflow.",
    items: [
      "REST endpoints",
      "Authentication and authorization",
      "Database integration",
      "Third-party APIs",
      "API documentation",
    ],
    tech: ["Java", "Spring Boot", "Python", "FastAPI", "PostgreSQL", "Redis"],
    project: "ingoboka",
    question: "What should I send first?",
    answer:
      "Describe one user journey, who can access it and the data each step needs. Include existing API documentation if available.",
  },
  {
    slug: "application-deployment",
    title: "Application Deployment",
    price: 75,
    cta: "Deploy My Application",
    problem:
      "Your application runs locally and needs a repeatable path to a cloud server or VPS.",
    solution:
      "I configure the host, route traffic over HTTPS and check that the application responds after a restart.",
    items: [
      "Linux server setup",
      "Docker Compose configuration",
      "Nginx reverse proxy",
      "HTTPS certificates",
      "Deployment checks and runbook",
    ],
    tech: ["Docker", "Linux", "Nginx", "VPS", "Azure"],
    project: "multi-tenant-pos",
    question: "Do I need to buy hosting first?",
    answer:
      "We can review traffic, storage and budget before you choose a server. You retain the hosting account.",
  },
  {
    slug: "devops",
    title: "CI/CD & Infrastructure Automation",
    price: 100,
    cta: "Automate My Workflow",
    problem:
      "Manual releases make it easy to skip tests or miss a configuration change.",
    solution:
      "I turn your release checklist into a pipeline your team can review and run again.",
    items: [
      "GitHub Actions workflows",
      "Automated builds and tests",
      "Deployment automation",
      "Infrastructure provisioning",
      "Release documentation",
    ],
    tech: ["GitHub Actions", "Terraform", "Docker", "Bash", "Linux"],
    project: "ingoboka",
    question: "Can production releases require approval?",
    answer:
      "We can separate build and deployment jobs and add an approval step where your repository plan supports it.",
  },
  {
    slug: "cloud-maintenance",
    title: "Cloud & Server Maintenance",
    price: plans[0].price,
    cta: "Explore Maintenance Plans",
    problem:
      "Your team needs someone to check backups, certificates and service health between releases.",
    solution:
      "I schedule routine checks and send a report covering risks, completed work and next steps.",
    items: [
      "Uptime monitoring",
      "Backup verification",
      "SSL monitoring",
      "Scheduled updates",
      "Monthly infrastructure report",
    ],
    tech: ["Linux", "Docker", "PostgreSQL", "Monitoring"],
    project: "multi-tenant-pos",
    question: "What happens if we need extra hours?",
    answer:
      "I flag work outside the plan and agree on a separate quotation with you before proceeding.",
  },
  {
    slug: "full-stack",
    title: "Full-Stack & MVP Development",
    price: 500,
    cta: "Discuss My Product",
    problem: "You want to test a product idea with a working user journey.",
    solution:
      "I scope the first release around that journey and connect the interface to a deployed backend.",
    items: [
      "Application architecture",
      "Frontend development",
      "Backend services",
      "Database implementation",
      "Initial deployment",
    ],
    tech: ["React", "Next.js", "Spring Boot", "FastAPI", "PostgreSQL"],
    project: "ingoboka",
    question: "How do we choose the first features?",
    answer:
      "We identify the action a user must complete to test the idea. Secondary features go into a separate backlog.",
  },
  {
    slug: "ai-integration",
    title: "AI & Machine Learning Integration",
    price: 150,
    cta: "Discuss AI Integration",
    problem:
      "You have a model or AI service and need a way for your application to use its output.",
    solution:
      "I connect inference to your workflow and define how to handle uncertain results and failures.",
    items: [
      "AI API integration",
      "Model serving",
      "Computer vision pipelines",
      "Python automation",
      "Backend integration",
    ],
    tech: ["Python", "FastAPI", "PyTorch", "TensorFlow", "OpenCV"],
    project: "water-meter-cv",
    question: "Can we use an existing model?",
    answer:
      "Yes. We first review its input format, sample outputs, usage permissions and hosting requirements.",
  },
];
export const faq = [
  [
    "Are you available for international projects?",
    "Yes. I work remotely from Kigali, Rwanda (UTC+2). We can agree on overlap hours before starting.",
  ],
  [
    "What technologies do you primarily work with?",
    "I build APIs with Java, Spring Boot, Python and PostgreSQL. For deployments I use Linux, Docker, Terraform and CI/CD pipelines.",
  ],
  [
    "Can you work with an existing application?",
    "Yes. I can review code, add backend features, troubleshoot deployments and improve infrastructure workflows.",
  ],
  [
    "Do you offer ongoing maintenance?",
    "Yes. Monthly plans include monitoring, backup checks, scheduled maintenance and deployment assistance within agreed hours.",
  ],
  [
    "How much does a project cost?",
    "I review the scope, integrations and delivery requirements before quoting. The service cards show starting prices in USD.",
  ],
  [
    "Can you work with software agencies?",
    "Yes. I can subcontract on backend development, deployment automation or ongoing support within an agreed schedule.",
  ],
  [
    "Are you available for employment?",
    "I’m open to remote backend and DevOps roles, including full-time and contract work.",
  ],
  [
    "How do we get started?",
    "Send a project description or job opportunity below. I’ll review it and suggest next steps.",
  ],
];
export const priceNote =
  "Prices are starting estimates in USD for clearly defined projects. Final pricing depends on scope, complexity and delivery requirements. Hosting and third-party service costs are billed separately.";
export const supportNote =
  "All packages cover scheduled support within the included engineering hours. Hosting, major migrations, additional development and emergency interventions are quoted separately. Monitoring does not include guaranteed 24/7 incident response.";
export const monthly = (slug: string) => slug === "cloud-maintenance";

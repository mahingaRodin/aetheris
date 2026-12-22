import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "ingoboka",
    title: "Ingoboka Microinsurance Platform",
    description:
      "A hackathon prototype for managing microinsurance policies, payments and claims through a web app and USSD.",
    techStack: ["Java", "Spring Boot", "PostgreSQL", "Next.js", "REST"],
    githubLink: "https://github.com/mahingaRodin/Ingoboka-api-v1",
    liveLink: "https://ingoboka-platform.vercel.app",
    imagePath:
      "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1600&h=1000&fit=crop&q=80",
    featured: true,
    categories: ["Backend", "Full-Stack", "DevOps"],
    problem:
      "People using basic phones need a way to access the same insurance workflows as web users.",
    role: "I led full-stack development and deployment. The challenge was supporting two interfaces without duplicating policy logic.",
    approach:
      "I connected React and Africa’s Talking USSD to a Spring Boot API with PostgreSQL and containerized the backend with Docker.",
    result:
      "The demo and source show policy, claims, payment, notification and partner workflows.",
  },
  {
    id: "multi-tenant-pos",
    title: "Multi-Tenant POS SaaS",
    description:
      "A point-of-sale API for retailers managing branches, inventory, shifts and payments.",
    techStack: [
      "Java",
      "Spring Boot",
      "Docker",
      "Kubernetes",
      "Swagger",
      "PostgreSQL",
      "Redis",
      "Helm",
    ],
    githubLink: "https://github.com/mahingaRodin/multi-tenant-pos-api",
    caseStudyLink: "https://github.com/mahingaRodin/mutli-tenant-pos-fe",
    imagePath:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&h=1000&fit=crop&q=80",
    categories: ["Backend", "DevOps", "Full-Stack"],
    problem:
      "Several businesses need to share infrastructure while keeping store operations separate.",
    role: "My backend work focused on tenant boundaries and repeatable deployment.",
    approach:
      "I organized the Spring Boot API around tenants, branches and shifts, documented requests with Swagger and packaged the service with Docker.",
    result:
      "The repository includes checkout integrations for cards and mobile money, plus Kubernetes deployment configuration.",
  },
  {
    id: "epiguard",
    title: "EpiGuard AI Microservices",
    description:
      "Health data services for routing clinic reports to analysis and prediction workflows.",
    techStack: ["Java", "Spring Boot", "Kafka", "Redis", "Python"],
    githubLink: "https://github.com/mahingaRodin/epiguard-microservices-be",
    imagePath:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&h=1000&fit=crop&q=80",
    categories: ["Backend", "AI & Machine Learning"],
    problem:
      "Processing reports and running models at the same time can tie up incoming requests.",
    role: "I worked on separating event ingestion from AI processing.",
    approach:
      "I used Kafka to pass events between services, PostgreSQL for records and Redis for caching.",
    result:
      "The backend and Python AI components are available as separate repositories.",
  },
  {
    id: "water-meter-cv",
    title: "Rwanda Water Meter Vision",
    description:
      "A computer vision pipeline for reading water meters from photographs.",
    techStack: ["Python", "YOLO", "OpenCV", "Computer Vision"],
    githubLink:
      "https://github.com/mahingaRodin/rwanda-water-meter-readiing-system",
    imagePath:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&h=1000&fit=crop&q=80",
    categories: ["AI & Machine Learning"],
    problem:
      "Manual meter reading requires a person to locate and transcribe the digits.",
    role: "I worked on detecting the display before interpreting the reading.",
    approach:
      "I used YOLO to locate the meter and Python image processing to prepare the display for recognition.",
    result: "The repository contains the image-based reading pipeline.",
  },
  {
    id: "facelocking",
    title: "FaceLocking Identity System",
    description: "Face tracking for a selected identity in video.",
    techStack: ["Python", "OpenCV", "ONNX", "Deep Learning"],
    githubLink: "https://github.com/mahingaRodin/FaceLocking.v2",
    imagePath:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1600&h=1000&fit=crop&q=80",
    categories: ["AI & Machine Learning"],
    problem: "A tracker needs to follow one person as the scene changes.",
    role: "I worked on matching a selected face across frames.",
    approach:
      "I combined OpenCV frame processing with ONNX inference for identity matching.",
    result: "The source includes tracking and action detection.",
  },
  {
    id: "pocketpilot",
    title: "PocketPilot Finance OS",
    description:
      "An iOS budget planner with spending guidance and a chat interface.",
    techStack: ["Swift", "Go", "iOS", "AI Insights"],
    githubLink: "https://github.com/mahingaRodin/PocketPilot-Fe",
    imagePath:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1600&h=1000&fit=crop&q=80",
    categories: ["Backend", "Full-Stack"],
    problem:
      "A bank balance alone does not show how much can be spent within a budget.",
    role: "I worked on connecting the mobile budget view to backend services.",
    approach:
      "I paired a Swift interface with Go services for budget information.",
    result:
      "The application includes a safe-to-spend view and chatbot assistance.",
  },
  {
    id: "solubility",
    title: "Solubility Predictor",
    description: "A Python model for estimating chemical solubility.",
    techStack: ["Python", "ML", "Data Science"],
    githubLink: "https://github.com/mahingaRodin/Solubility-Predictor",
    imagePath:
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1600&h=1000&fit=crop&q=80",
    categories: ["AI & Machine Learning"],
    problem: "Solubility measurements are not available for every molecule.",
    role: "I worked on mapping molecular properties to a numeric estimate.",
    approach:
      "I used molecular features as inputs to a prediction model in Python.",
    result: "The repository provides a model-based prediction example.",
  },
  {
    id: "cyber-maze",
    title: "Cyber Maze Security Lab",
    description: "A browser-based maze for learning security concepts.",
    techStack: ["HTML", "Security", "Lab Simulation"],
    githubLink: "https://github.com/mahingaRodin/cyber-maze-security-lab",
    imagePath:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&h=1000&fit=crop&q=80",
    categories: ["Security"],
    problem: "Students need a place to practice defensive decision-making.",
    role: "I designed a guided exercise around a maze.",
    approach: "I used HTML to present interactive security scenarios.",
    result: "The project provides a browser-based training exercise.",
  },
];

import type { SkillCategory } from "@/types";
export const skillCategories: SkillCategory[] = [
  {
    id: "Backend",
    title: "Backend Engineering",
    icon: "cpu",
    skills: [
      "Java · Spring Boot",
      "Python · FastAPI",
      "Go · REST APIs",
      "Authentication & microservices",
    ],
  },
  {
    id: "Cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "Linux · Bash · Nginx",
      "Docker · Compose · Azure",
      "Terraform · GitHub Actions",
      "Kubernetes · Helm · CI/CD",
    ],
  },
  {
    id: "Databases",
    title: "Databases & Messaging",
    icon: "cloud",
    skills: ["PostgreSQL", "Redis", "Kafka"],
  },
  {
    id: "Frontend",
    title: "Frontend",
    icon: "cpu",
    skills: ["React · Next.js", "TypeScript · JavaScript", "HTML · CSS"],
  },
  {
    id: "AI",
    title: "AI & Machine Learning",
    icon: "brain",
    skills: [
      "PyTorch · TensorFlow",
      "OpenCV · YOLO",
      "Python model integration",
    ],
  },
  {
    id: "Systems",
    title: "Systems & Security",
    icon: "shield",
    skills: [
      "C · C++",
      "Networking · API security",
      "Embedded systems · IoT · MQTT",
    ],
  },
];

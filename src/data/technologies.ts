import type { TechnologyGroup } from "../types/portfolio";

export const technologies: TechnologyGroup[] = [
  {
    title: "Backend",
    items: ["C#", ".NET", "ASP.NET Core", "Python", "FastAPI"],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    title: "Mobile",
    items: ["Kotlin", "Jetpack Compose", "Android"],
  },
  {
    title: "Bases de datos",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Firestore", "SAP HANA"],
  },
  {
    title: "Integraciones",
    items: ["SAP Business One", "SAP Service Layer", "Microsoft 365", "MSAL"],
  },
  {
    title: "Automatización & DevOps",
    items: ["Playwright", "RPA", "Docker", "Git", "Vercel"],
  },
];
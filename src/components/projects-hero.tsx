import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import ProjectCard from "@/components/project-card"

const projects = [
  {
    title: "EndoCare",
    platform: "Vercel · Azure",
    status: "Verejná ukážka",
    description:
      "Informačný systém pre endokrinologickú ambulanciu. Spája evidenciu pacientov, objednávanie termínov, čakáreň, vyšetrenia a laboratórne výsledky. Verejná ukážka so syntetickými dátami umožňuje vyskúšať si rolu lekára, sestry, recepcie aj administrátora. Frontend beží na Verceli, backend v Azure Container Apps z Docker obrazu uloženého v GHCR.",
    link: "https://endocare-lac.vercel.app/",
    github: "https://github.com/Tomas-Pytel/endocare",
    image: `${import.meta.env.BASE_URL}endocare.webp`,
    tags: [
      "Next.js",
      "ASP.NET",
      "PostgreSQL",
      "MUI",
      "Docker",
      "Azure",
      "Vercel",
    ],
  },
  {
    title: "Flatily",
    platform: "Vercel · Azure",
    status: "Vo vývoji",
    description:
      "Webová aplikácia na správu prenajímaných nehnuteľností, nájomníkov a zmlúv. Projekt je vo vývoji, neskôr pribudnú platby, vyúčtovanie a portál nájomníka. Frontend beží na Verceli, backend v Azure Container Apps z Docker obrazu uloženého v GHCR.",
    link: "https://flatily-rosy.vercel.app/",
    github: "https://github.com/Tomas-Pytel/flatily2",
    image: `${import.meta.env.BASE_URL}flatily.webp`,
    tags: [
      "Next.js",
      "ASP.NET",
      "PostgreSQL",
      "Supabase",
      "Zod",
      "Docker",
      "Azure",
      "Vercel",
    ],
  },
  {
    title: "Portfolio 2026",
    platform: "GitHub Pages",
    status: "Táto stránka",
    description:
      "Táto stránka — osobné portfólio postavené na modernom stacku s dôrazom na animácie, typografiu a čistý kód. Na GitHub Pages sa nasadzuje automaticky cez GitHub Actions.",
    link: "https://tomas-pytel.github.io/portfolio-app/",
    github: "https://github.com/tomas-pytel/portfolio-app",
    image: `${import.meta.env.BASE_URL}portfolio.webp`,
    tags: [
      "React",
      "Tailwind",
      "Framer Motion",
      "TypeScript",
      "GitHub Actions",
    ],
  },
]

export default function ProjectsHero() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-10 sm:px-10 sm:py-14">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 font-mono text-xs text-muted-foreground">
            Vybrané projekty
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Moja práca
          </h2>
        </div>
        <Link
          to="/projekty"
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
        >
          Všetky projekty
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            featured={i === 0}
            headingLevel="h3"
          />
        ))}
      </div>
    </section>
  )
}

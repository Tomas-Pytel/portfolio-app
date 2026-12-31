import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import ProjectCard from "@/components/project-card"

const projects = [
  {
    title: "EndoCare",
    platform: "Vercel · Azure",
    status: "Verejná ukážka",
    description:
      "Informačný systém pre endokrinologickú ambulanciu. Spája evidenciu pacientov, objednávanie termínov, čakáreň, vyšetrenia a laboratórne výsledky. Verejná ukážka so syntetickými dátami umožňuje vyskúšať si rolu lekára, sestry, recepcie aj administrátora.",
    deployment:
      "Backend beží ako Docker kontajner v Azure, databáza na Supabase.",
    highlights: [
      "Prístup podľa rolí pre lekára, sestru, recepciu a administrátora",
      "Záznam aktivity používateľov (audit log)",
      "Oficiálne číselníky: diagnózy MKCH-10 z NCZI a lieky zo ŠÚKL",
      "Zostavenie a testy v GitHub Actions pri každom pull requeste",
    ],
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
      "Webová aplikácia na správu nájomných nehnuteľností, nájomníkov a zmlúv. Projekt je vo vývoji, neskôr pribudnú platby, vyúčtovanie a portál nájomníka.",
    deployment:
      "API v .NET 10 s prihlásením cez Supabase Auth a typmi z OpenAPI.",
    highlights: [
      "Prihlásenie cez Supabase Auth",
      "Nasadenie backendu v Azure a frontendu na Verceli",
      "Integračné testy nad skutočnou databázou PostgreSQL cez Testcontainers",
      "Zostavenie a testy v GitHub Actions pri každom pull requeste",
    ],
    link: "https://flatily-rosy.vercel.app/",
    github: "https://github.com/Tomas-Pytel/flatily2",
    image: `${import.meta.env.BASE_URL}flatily.webp`,
    tags: [
      "Next.js",
      "ASP.NET",
      "xUnit",
      "PostgreSQL",
      "Supabase Auth",
      "Zod",
      "Docker",
      "Azure",
      "Vercel",
    ],
  },
  {
    title: "Portfolio Web",
    platform: "GitHub Pages",
    status: "Táto stránka",
    description:
      "Osobné portfólio určené pre recruiterov a vývojárov, ktoré predstavuje moje skúsenosti, technické zručnosti, realizované projekty a životopis.",
    deployment: "Na GitHub Pages sa nasadzuje automaticky cez GitHub Actions.",
    highlights: [
      "Kontrola kódu, zostavenie a nasadenie po každej zmene v hlavnej vetve",
      "Responzívny dizajn pre mobil aj desktop",
      "Animácie rešpektujú systémové nastavenie obmedzeného pohybu",
    ],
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
      <div className="mb-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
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

      <div>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={i}
            headingLevel="h3"
          />
        ))}
      </div>
    </section>
  )
}

import PageHeader from "@/components/page-header"
import ProjectCard from "@/components/project-card"
import { usePageMeta } from "@/lib/use-page-meta"

const allProjects = [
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

export default function ProjectsPage() {
  usePageMeta("projects")

  return (
    <>
      <PageHeader label="Projekty" title="Všetky projekty">
        Prehľad mojich doterajších prác, od komplexných full-stack aplikácií až
        po osobné experimenty. Každý projekt je pre mňa príležitosťou naučiť sa
        niečo nové.
      </PageHeader>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-8 gap-y-14 px-6 py-14 sm:px-10 md:grid-cols-2">
        {allProjects.map((project, i) => (
          <ProjectCard
            key={project.title}
            project={project}
            featured={i === 0}
          />
        ))}
      </div>
    </>
  )
}

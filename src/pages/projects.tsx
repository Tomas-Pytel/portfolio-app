import PageHeader from "@/components/page-header"
import ProjectCard from "@/components/project-card"
import { usePageMeta } from "@/lib/use-page-meta"

const allProjects = [
  {
    title: "EndoCare",
    platform: "Vercel · Azure",
    status: "Verejná ukážka",
    description:
      "Informačný systém pre endokrinologickú ambulanciu. Spája evidenciu pacientov, objednávanie termínov, čakáreň, vyšetrenia a laboratórne výsledky. Verejná ukážka so syntetickými dátami umožňuje vyskúšať si rolu lekára, sestry, recepcie aj administrátora.",
    deployment:
      "Frontend beží na Verceli, backend v Azure Container Apps z Docker obrazu uloženého v GHCR.",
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
      "Webová aplikácia na správu prenajímaných nehnuteľností, nájomníkov a zmlúv. Projekt je vo vývoji, neskôr pribudnú platby, vyúčtovanie a portál nájomníka.",
    deployment:
      "Frontend beží na Verceli, backend v Azure Container Apps z Docker obrazu uloženého v GHCR.",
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
      "Táto stránka — osobné portfólio postavené na modernom stacku s dôrazom na animácie, typografiu a čistý kód.",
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

export default function ProjectsPage() {
  usePageMeta("projects")

  return (
    <>
      <PageHeader label="Projekty" title="Všetky projekty">
        Prehľad mojich doterajších prác, od komplexných full-stack aplikácií až
        po osobné experimenty. Každý projekt je pre mňa príležitosťou naučiť sa
        niečo nové.
      </PageHeader>

      <div className="mx-auto max-w-[1200px] px-6 pb-16 sm:px-10">
        {allProjects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </>
  )
}

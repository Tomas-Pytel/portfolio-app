import { motion } from "framer-motion"
import { usePageMeta } from "@/lib/use-page-meta"
import ProjectCard from "@/components/project-card"

const allProjects = [
  {
    title: "EndoCare",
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
    <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-20 text-center md:text-left"
      >
        <h1 className="mb-6 text-5xl font-bold tracking-tighter text-white md:text-7xl">
          Všetky{" "}
          <span className="bg-linear-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            projekty
          </span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
          Prehľad mojich doterajších prác, od komplexných full-stack aplikácií
          až po osobné experimenty. Každý projekt je pre mňa príležitosťou
          naučiť sa niečo nové.
        </p>
      </motion.div>

      {/* Grid with projects */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2 lg:gap-12">
        {allProjects.map((project, i) => (
          <ProjectCard key={project.title} index={i} project={project} />
        ))}
      </div>
    </div>
  )
}

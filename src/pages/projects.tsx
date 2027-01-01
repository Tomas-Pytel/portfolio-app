import {
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  FlaskConical,
  Layers,
  LogIn,
  FileCode,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { Link } from "react-router-dom"
import PageHeader from "@/components/page-header"
import ProjectDetail, {
  type DetailedProject,
} from "@/components/project-detail"
import { usePageMeta } from "@/lib/use-page-meta"

const allProjects: DetailedProject[] = [
  {
    id: "endocare",
    title: "EndoCare",
    platform: "Vercel · Azure",
    status: "Verejná ukážka",
    description:
      "Informačný systém pre endokrinologickú ambulanciu. Spája evidenciu pacientov, objednávanie termínov, čakáreň, vyšetrenia a laboratórne výsledky. Verejná ukážka so syntetickými dátami umožňuje vyskúšať si rolu lekára, sestry, recepcie aj administrátora.",
    deployment:
      "Frontend beží na Verceli, backend v Azure Container Apps z Docker obrazu uloženého v GHCR.",
    features: [
      {
        icon: CalendarDays,
        title: "Kalendár a čakáreň",
        text: "Mesačný prehľad voľných slotov, správa objednávok, zoznam čakajúcich pacientov a grafy vyťaženosti počas dňa.",
      },
      {
        icon: ClipboardList,
        title: "Karta pacienta a vyšetrenie",
        text: "História návštev, graf vývoja hormónov, zápis anamnézy, nálezu a liekov s exportom uzavretého záznamu do PDF.",
      },
      {
        icon: FlaskConical,
        title: "Vitálne funkcie a laboratórium",
        text: "Zápis tlaku, tepu a BMI s upozornením mimo normy. Laboratórne žiadanky od odberu vzorky až po výsledky s referenčnými hodnotami.",
      },
      {
        icon: BookOpenCheck,
        title: "Číselníky NCZI a ŠÚKL",
        text: "Integrované oficiálne dáta: diagnózy podľa MKCH-10 (NCZI) a výber liekov pre endokrinológiu (ŠÚKL).",
      },
      {
        icon: ShieldCheck,
        title: "Roly a prístupy (RBAC)",
        text: "Oddelené moduly a oprávnenia pre lekára, sestru, recepciu a administrátora.",
      },
      {
        icon: ScrollText,
        title: "Audit log",
        text: "Záznam aktivity používateľov pre administrátora s možnosťou filtrovania podľa pacienta.",
      },
    ],
    technical: [
      "REST API s prístupom podľa rolí na každom endpointe",
      "Prihlásenie cez JWT a heslá uložené ako bcrypt hash",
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
    id: "flatily",
    title: "Flatily",
    platform: "Vercel · Azure",
    status: "Vo vývoji",
    description:
      "Webová aplikácia na správu prenajímaných nehnuteľností, nájomníkov a zmlúv. Projekt je vo vývoji, neskôr pribudnú platby, vyúčtovanie a portál nájomníka.",
    deployment:
      "Next.js frontend beží na Verceli, ASP.NET API v kontajneri na Azure Container Apps s oddelenou databázou pre vývoj a produkciu.",
    features: [
      {
        icon: LogIn,
        title: "Prihlásenie",
        text: "Používateľské účty cez Supabase Auth, API overuje token pri každej požiadavke.",
      },
      {
        icon: Layers,
        title: "Technický základ",
        text: "Web prepojený s nasadeným API a databázou, pripravený na ďalšie moduly.",
      },
    ],
    planned: [
      "Evidencia nehnuteľností v štruktúre budova, poschodie a priestor",
      "Nájomníci a nájomné zmluvy",
      "Platby, nedoplatky a ročné vyúčtovanie nákladov",
      "Portál nájomníka so zmluvou, platbami a nahlasovaním porúch",
    ],
    technical: [
      "Typy pre frontend generované z OpenAPI dokumentu backendu",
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
    id: "portfolio",
    title: "Portfolio Web",
    platform: "GitHub Pages",
    status: "Táto stránka",
    description:
      "Osobná prezentačná stránka postavená v Reacte a TypeScripte ako staticky generovaná aplikácia nasadená na GitHub Pages.",
    deployment: "Na GitHub Pages sa nasadzuje automaticky cez GitHub Actions.",
    features: [
      {
        icon: FileCode,
        title: "Statické generovanie stránok",
        text: "Pri builde sa vygeneruje statické HTML pre každú podstránku, takže na GitHub Pages fungujú aj priame odkazy bez 404 chyby.",
      },
      {
        icon: Sparkles,
        title: "Animácie",
        text: "Jemné prechody, ktoré rešpektujú systémové nastavenie obmedzeného pohybu.",
      },
      {
        icon: Search,
        title: "SEO",
        text: "Každá stránka má vlastný titulok a popis, sitemapa sa vytvára pri zostavení.",
      },
    ],
    technical: [
      "Kontrola kódu, zostavenie a nasadenie po každej zmene v hlavnej vetve",
      "Responzívny dizajn pre mobil aj desktop",
    ],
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
        Prehľad mojich doterajších prác s verejnou ukážkou a zdrojovým kódom na
        GitHube. Každý projekt pokrýva celý proces od návrhu databázy a
        backendového API až po nasadenie v cloude.
      </PageHeader>

      <div className="mx-auto max-w-300 px-6 pb-16 sm:px-10">
        <nav aria-label="Projekty na stránke" className="pt-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold">
            {allProjects.map(({ id, title }) => (
              <li key={id}>
                <Link
                  to={`#${id}`}
                  className="inline-block py-1 transition-colors hover:text-primary"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {allProjects.map((project) => (
          <ProjectDetail key={project.id} project={project} />
        ))}
      </div>
    </>
  )
}

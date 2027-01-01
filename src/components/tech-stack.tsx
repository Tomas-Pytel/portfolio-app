import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

const groups = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "react-original.svg" },
      { name: "Next.js", icon: "nextjs-original.svg" },
      { name: "TypeScript", icon: "typescript-original.svg" },
      { name: "Tailwind", icon: "tailwindcss-original.svg" },
      { name: "MUI", icon: "materialui-original.svg" },
      { name: "Bootstrap", icon: "bootstrap-original.svg" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "C#", icon: "csharp-original.svg" },
      { name: "ASP.NET", icon: "dotnetcore-original.svg" },
      { name: "Node.js", icon: "nodejs-original.svg" },
      { name: "Java", icon: "java-original.svg" },
      { name: "Python", icon: "python-original.svg" },
    ],
  },
  {
    title: "Databázy",
    items: [
      { name: "PostgreSQL", icon: "postgresql-original.svg" },
      { name: "Oracle", icon: "oracle-original.svg" },
      { name: "Supabase", icon: "supabase-original.svg" },
    ],
  },
  {
    title: "Cloud a nástroje",
    items: [
      { name: "Git", icon: "git-original.svg" },
      { name: "Docker", icon: "docker-original.svg" },
      { name: "Azure", icon: "azure-original.svg" },
      { name: "Vercel", icon: "vercel-original.svg" },
      { name: "GitHub Actions", icon: "githubactions-original.svg" },
    ],
  },
]

export default function TechStack() {
  return (
    <section className="mx-auto max-w-300 px-6 sm:px-10">
      <div className="grid grid-cols-1 gap-10 border-t border-border py-14 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Technológie, s ktorými pracujem
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Backend píšem v C# a ASP.NET Core, frontend v TypeScripte a Next.js.
            Z praxe mám skúsenosti aj s Javou, PostgreSQL a nasadzovaním
            aplikácií do Azure cez Docker.
          </p>
          <Link
            to="/o-mne"
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
          >
            Viac o mne
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 border-b border-border pb-2 text-sm font-bold">
                {group.title}
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {group.items.map((tech) => (
                  <li key={tech.name} className="flex items-center gap-2.5">
                    <img
                      src={`${import.meta.env.BASE_URL}icons/${tech.icon}`}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className="h-5 w-5 object-contain"
                    />
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

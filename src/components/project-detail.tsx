import { motion } from "framer-motion"
import { ArrowUpRight, Check, Globe, type LucideIcon } from "lucide-react"
import { Github } from "@/components/footer"
import type { Project } from "@/components/project-card"
import { Button } from "@/components/ui/button"

export interface DetailedProject extends Project {
  features: { icon: LucideIcon; title: string; text: string }[]
  /** Technical notes shown next to the deployment info */
  technical: string[]
  /** Features that are not done yet */
  planned?: string[]
}

/** Full section about one project, linked to as /projekty#id */
export default function ProjectDetail({
  project,
}: {
  project: DetailedProject
}) {
  const { id, title, platform, status, description, deployment } = project
  const { features, technical, planned, link, github, image, tags } = project

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-4 border-b border-border py-12 last:border-b-0 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <p className="mb-3 font-mono text-xs text-muted-foreground">
            {platform} · {status}
          </p>
          <h2
            id={`${id}-title`}
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {link && (
              <Button asChild className="h-auto px-5 py-3 font-bold">
                <a href={link} target="_blank" rel="noopener noreferrer">
                  <Globe />
                  Otvoriť projekt
                  <span className="sr-only"> {title}</span>
                  <ArrowUpRight />
                </a>
              </Button>
            )}
            {github && (
              <Button
                asChild
                variant="outline"
                className="h-auto px-5 py-3 font-semibold"
              >
                <a href={github} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                  Zdrojový kód
                  <span className="sr-only"> projektu {title}</span>
                </a>
              </Button>
            )}
          </div>
        </div>

        <img
          src={image}
          alt={`Ukážka projektu ${title}`}
          width={1440}
          height={810}
          className="aspect-video w-full rounded-2xl border border-border bg-secondary object-cover [--radius:0.625rem] lg:col-span-7"
        />
      </motion.div>

      <h3 className="mt-12 text-xl font-bold tracking-tight">Funkcionality</h3>
      <ul className="mt-6 grid gap-4 [--radius:0.625rem] sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {features.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="rounded-xl border border-border bg-card p-5 text-card-foreground sm:p-6"
          >
            <h4 className="flex items-center gap-3 font-semibold">
              <Icon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-primary"
              />
              {title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {text}
            </p>
          </li>
        ))}
      </ul>

      {planned && (
        <>
          <h3 className="mt-12 text-xl font-bold tracking-tight">
            Čo pribudne
          </h3>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
            {planned.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

      <h3 className="mt-12 text-xl font-bold tracking-tight">
        Technické riešenie
      </h3>
      <div className="mt-4 grid gap-6 text-sm leading-relaxed lg:grid-cols-2 lg:gap-12">
        <div>
          <p>{deployment}</p>
          <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
            {tags.join(" · ")}
          </p>
        </div>
        <ul className="space-y-2.5 text-muted-foreground">
          {technical.map((item) => (
            <li key={item} className="flex gap-3">
              <Check
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

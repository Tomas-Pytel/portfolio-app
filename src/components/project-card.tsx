import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Github } from "@/components/footer"
import ProjectDetail from "@/components/project-detail"
import { cn } from "@/lib/utils"

export interface Project {
  title: string
  platform: string
  status: string
  description: string
  deployment: string
  /** Shown as a list in the project detail */
  highlights: string[]
  link: string
  github?: string
  image: string
  tags: string[]
}

interface ProjectCardProps {
  project: Project
  /** Position in the list, every second project has the image on the right */
  index: number
  headingLevel?: "h2" | "h3"
}

export default function ProjectCard({
  project,
  index,
  headingLevel: Heading = "h2",
}: ProjectCardProps) {
  const { title, platform, status, description, deployment } = project
  const { link, github, image, tags } = project
  const reversed = index % 2 === 1

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group grid grid-cols-1 items-center gap-8 border-b border-border py-10 last:border-b-0 lg:grid-cols-12 lg:gap-12 lg:py-16"
    >
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "block aspect-video overflow-hidden rounded-2xl border border-border bg-secondary [--radius:0.625rem] lg:col-span-7",
          reversed && "lg:order-2"
        )}
      >
        <img
          src={image}
          alt={`Ukážka projektu ${title}`}
          width={1440}
          height={810}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </a>

      <div className="lg:col-span-5">
        <p className="mb-3 font-mono text-xs text-muted-foreground">
          {platform} · {status}
        </p>
        <div className="flex items-center justify-between gap-3">
          <Heading className="text-2xl font-extrabold tracking-tight transition-colors group-hover:text-primary sm:text-3xl">
            {title}
          </Heading>
          <div className="flex items-center gap-1 text-muted-foreground">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 transition-colors hover:text-foreground"
                title="Zdrojový kód na GitHube"
                aria-label={`Zdrojový kód projektu ${title} na GitHube`}
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 transition-colors hover:text-primary"
              title="Otvoriť projekt"
              aria-label={`Otvoriť projekt ${title}`}
            >
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
        <p className="mt-4 text-sm leading-relaxed">{deployment}</p>
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
          {tags.join(" · ")}
        </p>

        <ProjectDetail project={project} />
      </div>
    </motion.article>
  )
}

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Github } from "@/components/footer"
import { cn } from "@/lib/utils"

export interface Project {
  title: string
  platform: string
  status: string
  description: string
  link: string
  github?: string
  image: string
  tags: string[]
}

interface ProjectCardProps {
  project: Project
  /** Full-width card with the image next to the text */
  featured?: boolean
  headingLevel?: "h2" | "h3"
}

export default function ProjectCard({
  project,
  featured = false,
  headingLevel: Heading = "h2",
}: ProjectCardProps) {
  const { title, platform, status, description, link, github, image, tags } =
    project

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group flex flex-col gap-4",
        featured &&
          "md:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
      )}
    >
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block aspect-video overflow-hidden border border-border bg-secondary lg:col-span-7"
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
        <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>{platform}</span>
          <span>{status}</span>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-3">
          <Heading
            className={cn(
              "text-xl font-bold tracking-tight transition-colors group-hover:text-primary",
              featured && "lg:text-3xl"
            )}
          >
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

        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
          {tags.join(" · ")}
        </p>
      </div>
    </motion.article>
  )
}

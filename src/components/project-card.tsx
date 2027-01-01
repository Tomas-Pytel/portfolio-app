import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Github } from "@/components/footer"

export interface Project {
  /** Unique, also the id of the project section on the /projekty page */
  id: string
  title: string
  platform: string
  status: string
  description: string
  deployment: string
  /** Left out for this website, the visitor is already on it */
  link?: string
  github?: string
  image: string
  tags: string[]
}

interface ProjectCardProps {
  project: Project
  headingLevel?: "h2" | "h3"
}

export default function ProjectCard({
  project,
  headingLevel: Heading = "h2",
}: ProjectCardProps) {
  const { id, title, platform, status, description, deployment } = project
  const { link, github, image, tags } = project

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group grid grid-cols-1 items-center gap-8 border-b border-border py-10 last:border-b-0 lg:grid-cols-12 lg:gap-12 lg:py-16"
    >
      {/* Without a public link the image leads to the project detail.
          Every second project has the image on the right (group-even). */}
      <Link
        to={link ?? `/projekty#${id}`}
        target={link && "_blank"}
        rel={link && "noopener noreferrer"}
        className="block aspect-video overflow-hidden rounded-2xl border border-border bg-secondary [--radius:0.625rem] lg:col-span-7 lg:group-even:order-2"
      >
        <img
          src={image}
          alt={`Ukážka projektu ${title}`}
          width={1440}
          height={810}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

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
            {link && (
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
            )}
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
        <p className="mt-4 text-sm leading-relaxed">{deployment}</p>
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
          {tags.join(" · ")}
        </p>

        <Link
          to={`/projekty#${id}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary"
        >
          <span>
            Detail projektu
            <span className="sr-only"> {title}</span>
          </span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  )
}

import { ArrowRight, ArrowUpRight, Check, Globe, X } from "lucide-react"
import { Dialog } from "radix-ui"
import { Github } from "@/components/footer"
import type { Project } from "@/components/project-card"
import { Button } from "@/components/ui/button"

/** "Detail projektu" link that opens a modal with more about the project */
export default function ProjectDetail({ project }: { project: Project }) {
  const { title, platform, status, description, deployment } = project
  const { highlights, link, github, image, tags } = project

  return (
    <Dialog.Root>
      <Dialog.Trigger className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary">
        <span>
          Detail projektu
          <span className="sr-only"> {title}</span>
        </span>
        <ArrowRight className="h-4 w-4" />
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl outline-none [--radius:0.625rem] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95">
          {/* Stays visible while the content below scrolls */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border py-3 pr-3 pl-6 sm:pl-8">
            <p className="font-mono text-xs text-muted-foreground">
              {platform} · {status}
            </p>
            <Dialog.Close
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Zavrieť detail"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </div>

          <div className="overflow-y-auto overscroll-contain">
            <img
              src={image}
              alt={`Ukážka projektu ${title}`}
              width={1440}
              height={810}
              className="aspect-video w-full border-b border-border object-cover"
            />

            <div className="p-6 sm:p-8">
              <Dialog.Title className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {title}
              </Dialog.Title>
              <Dialog.Description className="mt-3 leading-relaxed text-muted-foreground">
                {description}
              </Dialog.Description>

              <div className="mt-6 grid gap-6 border-y border-border py-6 text-sm leading-relaxed sm:grid-cols-2 sm:gap-8">
                <div>
                  <h3 className="mb-2 text-muted-foreground">
                    Nasadenie a architektúra
                  </h3>
                  <p>{deployment}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-muted-foreground">
                    Použité technológie
                  </h3>
                  <p className="font-mono text-xs leading-relaxed">
                    {tags.join(" · ")}
                  </p>
                </div>
              </div>

              <h3 className="mt-6 font-bold">Čo je hotové</h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="h-auto px-5 py-3 font-bold">
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    <Globe />
                    Otvoriť projekt
                    <ArrowUpRight />
                  </a>
                </Button>
                {github && (
                  <Button
                    asChild
                    variant="outline"
                    className="h-auto px-5 py-3 font-semibold"
                  >
                    <a href={github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Zdrojový kód
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

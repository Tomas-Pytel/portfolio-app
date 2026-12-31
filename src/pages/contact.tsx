import { Send } from "lucide-react"
import CopyEmailButton from "@/components/copy-email-button"
import { Github, Linkedin } from "@/components/footer"
import PageHeader from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { usePageMeta } from "@/lib/use-page-meta"

const profiles = [
  {
    label: "GitHub",
    handle: "Tomas-Pytel",
    href: "https://github.com/Tomas-Pytel",
    icon: Github,
  },
  {
    label: "LinkedIn",
    handle: "Tomáš Pytel",
    href: "https://www.linkedin.com/in/tom%C3%A1%C5%A1-pytel-6272863a4/",
    icon: Linkedin,
  },
]

export default function Contact() {
  usePageMeta("contact")

  return (
    <>
      <PageHeader
        label="Kontakt"
        title="Máte projekt alebo nápad? Ozvite sa mi."
      >
        <p>Som otvorený novým príležitostiam a zaujímavým spoluprácam</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CopyEmailButton />
          <Button
            asChild
            variant="outline"
            className="h-auto px-6 py-3.5 font-semibold"
          >
            <a href="mailto:tomas.pytel12@gmail.com">
              <Send />
              Poslať správu
            </a>
          </Button>
        </div>
      </PageHeader>

      <div className="mx-auto grid max-w-300 grid-cols-1 gap-8 px-6 py-14 [--radius:0.625rem] sm:grid-cols-2 sm:px-10">
        {profiles.map(({ label, handle, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-5 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
          >
            <Icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-primary" />
            <span>
              <span className="block font-bold">{label}</span>
              <span className="text-sm text-muted-foreground">{handle}</span>
            </span>
          </a>
        ))}
      </div>
    </>
  )
}

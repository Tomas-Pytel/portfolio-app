import PageHeader from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, GraduationCap } from "lucide-react"
import { usePageMeta } from "@/lib/use-page-meta"

interface JourneyItem {
  title: string
  company: string
  period: string
  // An array is shown as a bullet list
  description: string | string[]
  type: "work" | "edu"
}

const journey: JourneyItem[] = [
  {
    title: "Programátor / IT systems developer (junior)",
    company: "IPESOFT spol. s r.o., Žilina",
    period: "FEB 2025 – APR 2026",
    description: [
      "Tímový vývoj a údržba informačných systémov (Java, JavaScript, React, TypeScript)",
      "Práca s databázou PostgreSQL a písanie SQL dotazov",
      "Návrh UI/UX a implementácia aplikačného rozhrania pre interný systém",
    ],
    type: "work",
  },
  {
    title: "Biomedicínska informatika (Ing.)",
    company: "Žilinská univerzita (FRI)",
    period: "2026 – súčasnosť",
    description:
      "Súčasné inžinierske štúdium na Fakulte riadenia a informatiky.",
    type: "edu",
  },
  {
    title: "Inteligentné informačné systémy (Ing.)",
    company: "Žilinská univerzita (FRI)",
    period: "2025 – 2026",
    description:
      "Inžinierske štúdium so zameraním na pokročilé informačné systémy a AI.",
    type: "edu",
  },
  {
    title: "Informatika (Bc.)",
    company: "Žilinská univerzita (FRI)",
    period: "2022 – 2025",
    description: "Získanie bakalárskeho titulu v odbore Informatika.",
    type: "edu",
  },
  {
    title: "Bilingválna sekcia, anglický jazyk",
    company: "Gymnázium J. M. Hurbana, Čadca",
    period: "2017 – 2022",
    description:
      "Stredoškolské štúdium zamerané na anglický jazyk v bilingválnej sekcii.",
    type: "edu",
  },
]

export default function About() {
  usePageMeta("about")

  return (
    <>
      <PageHeader label="O mne" title="Niečo o mne" />
      <div className="mx-auto max-w-300 px-6 py-14 sm:px-10">
        {/* About me */}
        <section className="mb-20 max-w-3xl">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Som full-stack vývojár s vyše rokom komerčnej praxe z firmy IPESOFT,
            kde som pracoval na vývoji informačných systémov v Reacte,
            TypeScripte, Jave a PostgreSQL. Popri tom študujem inžiniersky
            stupeň v študijnom odbore Biomedicínska informatika na Žilinskej
            univerzite (FRI) a vo vlastných projektoch sa zameriavam najmä na
            kombináciu Next.js, ASP.NET, Dockeru a nasadzovania v cloude.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Po ukončení spolupráce v IPESOFTe na jar 2026 som sa sústredil na
            prechod do inžinierskeho ročníka a vývoj rozsiahlejších full-stack
            systémov (EndoCare, Flatily). Aktuálne hľadám pracovnú pozíciu
            fullstack vývojára, kde môžem pracovať na reálnych produktoch od
            databázy až po používateľské rozhranie.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Okrem samotného programovania prevádzkujem doma vlastný testovací
            server pre webové aplikácie, vďaka čomu si v praxi rozširujem
            skúsenosti so self-hostingom a serverovou infraštruktúrou.
          </p>
        </section>

        {/* My Timeline */}
        <section>
          <h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-4xl">
            Moja cesta
          </h2>

          {/* Timeline container, --radius brings back rounded corners just here */}
          <div className="relative ml-3 space-y-8 border-l-2 border-primary/60 pb-4 [--radius:0.625rem] md:ml-6">
            {journey.map((item, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                {/* Ikona na časovej osi (Node) */}
                <div className="absolute top-4 -left-5.25 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-secondary text-primary shadow-sm">
                  {item.type === "work" ? (
                    <Briefcase size={18} />
                  ) : (
                    <GraduationCap size={18} />
                  )}
                </div>

                {/* Card content */}
                <Card className="border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/80 hover:shadow-lg hover:shadow-primary/20">
                  <CardHeader className="flex flex-col items-start gap-4 space-y-0 pb-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <CardTitle className="text-xl font-bold text-foreground">
                        <h3>{item.title}</h3>
                      </CardTitle>
                      <div className="mt-2 flex items-center gap-2 text-sm font-medium text-primary/80">
                        {item.company}
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className="shrink-0 border-primary/20 bg-primary/10 text-primary"
                    >
                      {item.period}
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    {Array.isArray(item.description) ? (
                      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                        {item.description.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

import Hero from "@/components/hero"
import Metrics from "@/components/metrics"
import ProjectsHero from "@/components/projects-hero"
import TechStack from "@/components/tech-stack"
import { usePageMeta } from "@/lib/use-page-meta"

export default function Home() {
  usePageMeta("home")

  // Schema for google
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Tomáš Pytel",
    givenName: "Tomáš",
    familyName: "Pytel",
    email: "mailto:tomas.pytel12@gmail.com",
    jobTitle: "Full-stack Developer",
    url: "https://tomas-pytel.github.io/portfolio-app/",
    nationality: {
      "@type": "Country",
      name: "Slovakia",
    },

    address: {
      "@type": "PostalAddress",
      addressLocality: "Čadca",
      addressCountry: "SK",
    },

    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Žilinská univerzita v Žiline",
    },

    knowsAbout: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind",
      "PostgreSQL",
      "C#",
      "ASP.NET",
      "Git",
      "Java",
      "Frontend Development",
      "Backend Development",
      "Full-stack Development",
    ],
    sameAs: [
      "https://github.com/Tomas-Pytel",
      "https://www.linkedin.com/in/tomáš-pytel-6272863a4/",
    ],
  }

  return (
    <div>
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      <Hero />
      <Metrics />
      <ProjectsHero />
      <TechStack />
    </div>
  )
}

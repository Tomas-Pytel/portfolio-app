const metrics = [
  { value: "1+", label: "rok praxe vo vývoji" },
  { value: "3", label: "nasadené webové projekty" },

  { value: "CI/CD", label: "Docker, GitHub Actions, Azure" },
  { value: "Bc.", label: "informatika, pokračujem na Ing." },
]

export default function Metrics() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-8 pb-8 sm:px-10">
      <dl className="grid grid-cols-2 gap-8 border-b border-border py-8 lg:grid-cols-4">
        {metrics.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1.5 text-sm text-muted-foreground">{label}</dt>
            <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

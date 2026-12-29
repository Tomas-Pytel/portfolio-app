interface PageHeaderProps {
  label: string
  title: string
  children?: React.ReactNode
}

// Dark header with the angled edge, shared by all subpages
export default function PageHeader({
  label,
  title,
  children,
}: PageHeaderProps) {
  return (
    <header className="bg-hero hero-cut">
      <div className="mx-auto max-w-[1200px] animate-in px-6 pt-12 pb-20 duration-700 fade-in sm:px-10 lg:pt-16 lg:pb-28">
        <p className="mb-3 font-mono text-xs text-muted-foreground">{label}</p>
        <h1 className="max-w-3xl text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.06] font-extrabold tracking-[-0.03em]">
          {title}
        </h1>
        {children && (
          <div className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
            {children}
          </div>
        )}
      </div>
    </header>
  )
}

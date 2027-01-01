import { useState } from "react"
import { Link, NavLink as RouterNavLink } from "react-router-dom"
import { Button } from "./ui/button"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

export interface NavLink {
  label: string
  href: string
  icon?: React.ElementType
}

const links: NavLink[] = [
  { label: "Domov", href: "/" },
  { label: "Projekty", href: "/projekty" },
  { label: "O mne", href: "/o-mne" },
  { label: "Kontakt", href: "/kontakt" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="Hlavná navigácia" className="bg-hero">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-8 py-6">
          <Link
            to="/"
            aria-label="Tomáš Pytel – domov"
            onClick={() => setOpen(false)}
          >
            <img
              src={`${import.meta.env.BASE_URL}portfolio-logo-192.webp`}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            {links.map((link) => (
              <RouterNavLink
                key={link.href}
                to={link.href}
                className="py-1 transition-colors hover:text-foreground aria-[current=page]:text-primary"
              >
                {link.label}
              </RouterNavLink>
            ))}
          </div>

          <Button
            asChild
            className="hidden h-auto px-4 py-2 text-xs font-semibold md:inline-flex"
          >
            <Link to="/kontakt">Kontaktujte ma</Link>
          </Button>

          {/* Mobile hamburger */}
          <button
            className="flex items-center justify-center rounded-lg border border-hero-border p-2.5 text-muted-foreground transition-colors [--radius:0.625rem] hover:text-primary md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Zavrieť menu" : "Otvoriť menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden border-t border-hero-border md:hidden"
            >
              <div className="flex flex-col py-3">
                {links.map((link) => (
                  <RouterNavLink
                    key={link.href}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="py-3 font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-primary"
                  >
                    {link.label}
                  </RouterNavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}

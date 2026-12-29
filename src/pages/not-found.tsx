import { useEffect } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  useEffect(() => {
    document.title = "Stránka sa nenašla | Tomáš Pytel"
  }, [])

  return (
    <div className="mx-auto max-w-4xl animate-in px-6 py-32 text-center duration-700 fade-in">
      <p className="mb-6 text-sm font-bold tracking-[0.3em] text-amber-500 uppercase">
        Chyba 404
      </p>
      <h1 className="mb-8 text-5xl font-bold tracking-tighter text-white md:text-7xl">
        Stránka sa{" "}
        <span className="bg-linear-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
          nenašla
        </span>
      </h1>
      <p className="mx-auto mb-12 max-w-125 text-lg text-zinc-400">
        Adresa neexistuje alebo bola presunutá.
      </p>
      <Button
        size="lg"
        asChild
        className="rounded-full bg-amber-500 px-8 font-bold text-zinc-950 transition-all hover:scale-105 hover:bg-amber-400"
      >
        <Link to="/">Späť na úvod</Link>
      </Button>
    </div>
  )
}

import { useEffect } from "react"
import { Link } from "react-router-dom"
import PageHeader from "@/components/page-header"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  useEffect(() => {
    document.title = "Stránka sa nenašla | Tomáš Pytel"
  }, [])

  return (
    <PageHeader label="Chyba 404" title="Stránka sa nenašla">
      <p>Adresa neexistuje alebo bola presunutá.</p>
      <Button asChild className="mt-8 h-auto px-6 py-3 font-bold">
        <Link to="/">Späť na úvod</Link>
      </Button>
    </PageHeader>
  )
}

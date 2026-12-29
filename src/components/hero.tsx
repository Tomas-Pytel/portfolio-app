import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="overflow-hidden bg-hero hero-cut">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-6 pt-10 pb-16 sm:px-10 lg:min-h-[600px] lg:grid-cols-2 lg:pt-6 lg:pb-24"
      >
        <div>
          <p className="mb-3 text-sm font-medium text-muted-foreground sm:text-base">
            Som Tomáš Pytel, Full-stack Developer
          </p>
          <h1 className="max-w-xl text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.03em]">
            Tvorím digitálne produkty spojením kódu a dizajnu
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Špecializujem sa na moderné používateľské rozhrania a škálovateľné
            webové aplikácie, ktoré spájajú estetiku s funkčnosťou
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button asChild className="h-auto px-6 py-3 font-bold">
              <Link to="/kontakt">Kontaktujte ma</Link>
            </Button>
            <Link
              to="/projekty"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
            >
              Zobraziť projekty
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Can be replaced with a portrait photo on a dark background */}
        <img
          src={`${import.meta.env.BASE_URL}portfolio-logo.webp`}
          alt=""
          width={490}
          height={490}
          className="mx-auto w-full max-w-80 hero-image-mask mix-blend-lighten contrast-125 lg:mr-0 lg:max-w-[490px]"
        />
      </motion.div>
    </section>
  )
}

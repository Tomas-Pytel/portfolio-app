import { MotionConfig } from "framer-motion"
import { Outlet, ScrollRestoration } from "react-router-dom"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

export function App() {
  return (
    // Respects the "reduce motion" system setting
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        {/* Skip link for keyboard users */}
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-primary-foreground"
        >
          Preskočiť na obsah
        </a>

        {/* Navigation */}
        <Navbar />

        {/** Main section */}
        <main id="obsah" tabIndex={-1} className="min-h-screen outline-none">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
        {/* The first page of every visit has the key "default", the address
            keeps its position separate so links like /projekty#flatily work */}
        <ScrollRestoration
          getKey={({ key, pathname, hash }) =>
            key === "default" ? pathname + hash : key
          }
        />
      </div>
    </MotionConfig>
  )
}

export default App

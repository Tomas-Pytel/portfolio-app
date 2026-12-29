import { MotionConfig } from "framer-motion"
import { Outlet, ScrollRestoration } from "react-router-dom"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

export function App() {
  return (
    // Respects the "reduce motion" system setting
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-amber-500/30 selection:text-amber-50">
        {/* Skip link for keyboard users */}
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:font-bold focus:text-zinc-950"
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
        <ScrollRestoration />
      </div>
    </MotionConfig>
  )
}

export default App

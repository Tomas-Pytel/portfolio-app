import { Outlet, ScrollRestoration } from "react-router-dom"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

export function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-amber-500/30 selection:text-amber-50">
      {/* Navigation */}
      <Navbar />

      {/** Main section */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default App

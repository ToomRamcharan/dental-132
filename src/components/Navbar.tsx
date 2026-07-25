"use client"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar({ config }: { config: any }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h)
  }, [])
  return (
    <nav className={`"fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/70 backdrop-blur-xl py-3" : "bg-black/40 backdrop-blur-sm py-5"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold font-heading text-white">Platina Dental - Ramanthapur</a>
        <div className="hidden lg:flex items-center gap-8">
          {["Home","About","Services","Doctors","Testimonials","FAQ","Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-white/70 hover:text-white transition-colors text-sm">{l}</a>
          ))}
        </div>
        <a href="#contact" className="hidden lg:block bg-white text-foreground px-5 py-2.5 font-medium text-sm backdrop-blur-sm">Book Now</a>
        <button className="lg:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </nav>
  )
}

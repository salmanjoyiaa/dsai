"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const scrollToBooking = () => {
    scrollToSection("booking")
  }

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-bold text-foreground hover:text-primary transition"
            aria-label="Dream State AI Home"
          >
            Dream State AI
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            <button
              onClick={() => scrollToSection("solutions")}
              className="text-muted-foreground hover:text-foreground transition"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-muted-foreground hover:text-foreground transition"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("results")}
              className="text-muted-foreground hover:text-foreground transition"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("case-studies")}
              className="text-muted-foreground hover:text-foreground transition"
            >
              Case Studies
            </button>
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Button
            onClick={scrollToBooking}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all group"
            aria-label="Book a free AI consultation"
          >
            Book Consultation
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-all"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card animate-slideInDown">
          <div className="px-4 py-4 space-y-3 flex flex-col">
            <button
              onClick={() => scrollToSection("solutions")}
              className="text-muted-foreground hover:text-foreground transition py-2 text-left"
            >
              Solutions
            </button>
            <button
              onClick={() => scrollToSection("process")}
              className="text-muted-foreground hover:text-foreground transition py-2 text-left"
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection("results")}
              className="text-muted-foreground hover:text-foreground transition py-2 text-left"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection("case-studies")}
              className="text-muted-foreground hover:text-foreground transition py-2 text-left"
            >
              Case Studies
            </button>
            <Button
              onClick={scrollToBooking}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-4"
            >
              Book Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

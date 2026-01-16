"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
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
            className="flex items-center gap-2 hover:opacity-80 transition"
            aria-label="Dream State AI Home"
          >
            {/* Logo Icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground font-bold text-lg">DS</span>
            </div>
            {/* Logo Text */}
            <div className="hidden sm:flex flex-col">
              <span className="text-xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dream State</span>
              </span>
              <span className="text-xs text-muted-foreground font-medium tracking-wider">AI SOLUTIONS</span>
            </div>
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

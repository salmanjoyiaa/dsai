"use client"

import type React from "react"

import Link from "next/link"
import { Mail, Linkedin, Twitter, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // TODO: Backend Integration - Connect to email service (Mailchimp, ConvertKit, Resend)
      // Example: await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) })
      console.log("Newsletter subscription:", email)
      setSubscribed(true)
      setEmail("")
      // Reset after 3 seconds
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground/5 border-t border-border" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <span className="text-primary-foreground font-bold text-lg">DS</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dream State</span>
                </span>
                <span className="text-[10px] text-muted-foreground font-medium tracking-wider">AI SOLUTIONS</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building intelligent AI systems that drive real business results. Trusted by industry leaders.
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://linkedin.com"
                aria-label="Visit our LinkedIn"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Visit our Twitter"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                aria-label="Visit our GitHub"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@dreamstateai.com"
                aria-label="Send us an email"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Custom AI Development
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  AI Automation
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  AI Agents & Chatbots
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Computer Vision
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Data Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Blog & Resources
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  White Papers
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-foreground transition text-left"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Stay Updated</h4>
            <p className="text-sm text-muted-foreground mb-4">Get AI insights and company updates</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email for newsletter subscription"
                className="border-border bg-card focus-visible:ring-primary/30 focus-visible:border-primary text-sm"
              />
              <Button type="submit" size="sm" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {subscribed ? "Subscribed!" : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Certifications and compliance */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">ISO</span>
              </div>
              <div className="text-xs">
                <p className="font-semibold text-foreground">ISO 27001</p>
                <p className="text-muted-foreground">Information Security</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-accent/10 flex items-center justify-center">
                <span className="text-xs font-bold text-accent">SOC</span>
              </div>
              <div className="text-xs">
                <p className="font-semibold text-foreground">SOC 2 Type II</p>
                <p className="text-muted-foreground">Compliance Verified</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">WCAG</span>
              </div>
              <div className="text-xs">
                <p className="font-semibold text-foreground">WCAG 2.1</p>
                <p className="text-muted-foreground">AA Compliant</p>
              </div>
            </div>
          </div>

          {/* Bottom footer */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">© {currentYear} Dream State AI. All rights reserved.</p>
            <nav className="flex flex-wrap gap-4 md:gap-6 justify-center md:justify-end" aria-label="Legal links">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Terms of Service
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Cookie Policy
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-sm text-muted-foreground hover:text-foreground transition"
              >
                Status Page
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}

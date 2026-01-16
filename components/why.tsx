"use client"

import { CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"

export default function Why() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const reasons = [
    "Experienced AI engineers with proven track record",
    "Open-source & enterprise LLM expertise",
    "Clear, jargon-free communication",
    "Long-term support and partnership",
    "Delivery-first mindset",
    "Custom solutions, not templates",
  ]

  return (
    <section className="bg-muted/30 py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className={isVisible ? "animate-slideInLeft" : "opacity-0"}>
            <h2 className="text-balance text-3xl md:text-4xl font-bold text-foreground mb-8">Why Dream State AI</h2>
            <div className="space-y-4">
              {reasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 group p-3 rounded-lg hover:bg-background/50 transition-all duration-300"
                  style={{
                    animationDelay: isVisible ? `${idx * 50}ms` : "0ms",
                  }}
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1 group-hover:scale-125 group-hover:text-accent transition-all duration-300" />
                  <p className="text-lg text-foreground group-hover:text-primary transition-colors">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`relative group ${isVisible ? "animate-slideInRight" : "opacity-0"}`}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="relative bg-muted rounded-2xl aspect-square flex items-center justify-center overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-300">
              <img
                src="/ai-team-collaboration-discussion-working.jpg"
                alt="Team collaboration"
                className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useState } from "react"

export default function TrustBadges() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const companies = [
    { name: "Apex Corp", logo: "🏢" },
    { name: "NexaFlow", logo: "⚡" },
    { name: "GlobalData", logo: "🌍" },
    { name: "Syntech", logo: "🔗" },
    { name: "Horizon", logo: "🚀" },
  ]

  return (
    <section className="bg-background py-16 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p
          className={`text-center text-sm text-muted-foreground mb-12 ${isVisible ? "animate-fadeInDown" : "opacity-0"}`}
        >
          Trusted by innovative startups and enterprise teams
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center mb-8">
          {companies.map((company, idx) => (
            <div
              key={company.name}
              className={`flex flex-col items-center gap-3 p-4 hover:scale-110 transition-transform duration-300 ${
                isVisible ? "animate-scaleIn" : "opacity-0"
              }`}
              style={{
                animationDelay: isVisible ? `${idx * 100}ms` : "0ms",
              }}
            >
              <div className="text-4xl hover:scale-125 transition-transform duration-300">{company.logo}</div>
              <p className="text-sm font-medium text-foreground text-center">{company.name}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 justify-center pt-8 border-t border-border">
          <div
            className={`flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 hover:text-primary ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Production-ready AI
          </div>
          <div
            className={`flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 hover:text-primary ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "100ms" }}
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Secure & Scalable
          </div>
          <div
            className={`flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 hover:text-primary ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "200ms" }}
          >
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            Business-focused Delivery
          </div>
        </div>
      </div>
    </section>
  )
}

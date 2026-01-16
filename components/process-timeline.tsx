"use client"

import { useEffect, useState } from "react"

export default function ProcessTimeline() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const steps = [
    {
      number: 1,
      title: "Discovery & Strategy",
      description: "Understand your business goals and AI opportunities",
      icon: "🔍",
    },
    {
      number: 2,
      title: "AI System Design",
      description: "Architect scalable, production-ready solutions",
      icon: "🎨",
    },
    {
      number: 3,
      title: "Development & Training",
      description: "Build and train models with your data",
      icon: "⚙️",
    },
    {
      number: 4,
      title: "Deployment & Scaling",
      description: "Launch and optimize in production",
      icon: "🚀",
    },
  ]

  return (
    <section id="process" className="bg-muted/30 py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-fadeInDown" : "opacity-0"}`}>
          <h2 className="text-balance text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Path to Production AI
          </h2>
          <p className="text-muted-foreground">A structured approach to delivering real AI impact</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center text-center group ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
              style={{
                animationDelay: isVisible ? `${idx * 150}ms` : "0ms",
              }}
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-bold text-2xl group-hover:scale-125 transition-all duration-300 shadow-lg">
                  <span>{step.icon}</span>
                </div>
              </div>

              <h3 className="font-semibold text-foreground mb-2 text-lg group-hover:text-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {step.description}
              </p>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-8 w-8 h-px bg-gradient-to-r from-primary/30 to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

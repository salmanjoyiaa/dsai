"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useState } from "react"

export default function CaseStudies() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const studies = [
    {
      problem: "Support Bottlenecks",
      solution: "Autonomous Agent",
      outcome: "40% Faster Resolution",
      icon: "🤖",
      image: "/customer-support-dashboard-ai-agent.jpg",
    },
    {
      problem: "Manual Data Analysis",
      solution: "AI Analytics Platform",
      outcome: "10x Processing Speed",
      icon: "📊",
      image: "/data-analytics-interface-dashboards.jpg",
    },
    {
      problem: "Quality Control",
      solution: "Vision-based Detection",
      outcome: "99.2% Accuracy",
      icon: "👁️",
      image: "/computer-vision-quality-control-detection.jpg",
    },
  ]

  return (
    <section id="case-studies" className="bg-background py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-fadeInDown" : "opacity-0"}`}>
          <h2 className="text-balance text-3xl md:text-4xl font-bold text-foreground mb-4">
            Deployed Solutions & Results
          </h2>
          <p className="text-lg text-muted-foreground">Real AI systems delivering real business impact</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {studies.map((study, idx) => (
            <Card
              key={idx}
              className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col focus-within:ring-2 focus-within:ring-primary ${
                isVisible ? "animate-fadeInUp" : "opacity-0"
              }`}
              style={{
                animationDelay: isVisible ? `${idx * 150}ms` : "0ms",
              }}
              tabIndex={0}
              role="article"
              aria-label={`Case study: ${study.problem} solved with ${study.solution}, achieving ${study.outcome}`}
            >
              <div className="h-48 bg-muted overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={study.image || "/placeholder.svg"}
                  alt={`${study.solution} - solving ${study.problem} with ${study.outcome} improvement`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 text-3xl opacity-80 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300" aria-hidden="true">
                  {study.icon}
                </div>
              </div>
              <div className="p-6 space-y-4 bg-gradient-to-b from-background to-muted/20 group-hover:to-muted/40 transition-colors duration-300 flex flex-col flex-grow">
                <div>
                  <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">Problem</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {study.problem}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">Solution</p>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {study.solution}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Badge className="bg-primary/10 text-primary border-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {study.outcome}
                  </Badge>
                  <ArrowUpRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

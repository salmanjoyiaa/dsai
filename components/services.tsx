"use client"

import { Card } from "@/components/ui/card"
import { Zap, MessageSquare, Eye, BarChart3, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export default function Services() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const services = [
    {
      title: "Custom AI Solutions",
      description: "Bespoke AI systems tailored to your unique business challenges and goals.",
      icon: Sparkles,
      image: "/custom-ai-development-solution-interface.jpg",
    },
    {
      title: "AI Automation & Workflows",
      description: "Streamline operations with intelligent automation that saves time and reduces costs.",
      icon: Zap,
      image: "/workflow-automation-process-diagram.jpg",
    },
    {
      title: "AI Agents & Chatbots",
      description: "Deploy intelligent agents for customer support, lead generation, and engagement.",
      icon: MessageSquare,
      image: "/ai-chatbot-interface-conversation.jpg",
    },
    {
      title: "Computer Vision Systems",
      description: "Advanced visual intelligence for detection, classification, and analysis tasks.",
      icon: Eye,
      image: "/computer-vision-detection-analysis.jpg",
    },
    {
      title: "Data Analytics & Dashboards",
      description: "Transform raw data into actionable insights with AI-powered analytics.",
      icon: BarChart3,
      image: "/data-analytics-dashboard.png",
    },
  ]

  return (
    <section id="solutions" className="bg-background py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? "animate-fadeInDown" : "opacity-0"}`}>
          <h2 className="text-balance text-3xl md:text-4xl font-bold text-foreground mb-4">
            High-Impact AI Capabilities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI solutions designed for enterprise-scale impact
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <Card
                key={idx}
                className={`group overflow-hidden hover:shadow-xl transition-all duration-500 flex flex-col hover:-translate-y-2 focus-within:ring-2 focus-within:ring-primary ${
                  isVisible ? "animate-fadeInUp" : "opacity-0"
                }`}
                style={{
                  animationDelay: isVisible ? `${idx * 80}ms` : "0ms",
                }}
                tabIndex={0}
                role="article"
                aria-label={`${service.title}: ${service.description}`}
              >
                <div className="h-40 bg-muted overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow bg-gradient-to-b from-background to-muted/30 group-hover:from-background group-hover:to-muted/50 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary mb-3 group-hover:scale-125 transition-transform duration-300" />
                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {service.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, TrendingUp, BarChart3 } from "lucide-react"
import { useEffect, useState, useRef } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Added parallax mouse tracking effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        })
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section ref={heroRef} className="relative overflow-hidden bg-background">
      {/* Enhanced background with animated gradients and shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-10 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-50 animate-pulse delay-1000"></div>

        {/* Animated gradient orbs */}
        <div className="absolute top-40 right-1/3 w-64 h-64 bg-gradient-to-br from-primary/20 to-accent/10 rounded-full blur-3xl opacity-30 animate-float-slow"></div>
        <div
          className="absolute bottom-20 right-1/4 w-80 h-80 bg-gradient-to-tl from-accent/15 to-primary/10 rounded-full blur-3xl opacity-25 animate-float-slow"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}>
            {/* Improved badge with enhanced styling */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-accent/20 text-primary px-4 py-2 rounded-full text-sm font-medium animate-floatingBadge border border-primary/30">
              <Sparkles className="w-4 h-4 animate-pulse" />
              Powering Next-Generation AI
            </div>

            <h1 className="text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Building Intelligent AI Systems That Drive{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Real Business Results.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              End-to-end AI solutions, automation, and AI agents designed for scalability, accuracy, and impact.
              Transform your business with production-ready AI that solves real problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105"
              >
                Book a Free AI Consultation
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" })}
                className="border-border hover:bg-muted bg-transparent group hover:scale-105 transition-all"
              >
                View Our AI Solutions
                <Zap className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>

            {/* Enhanced trust badges with better visuals */}
            <div className="flex flex-wrap gap-8 pt-8">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-3 h-3 rounded-full bg-primary group-hover:w-4 group-hover:h-4 transition-all"></div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  Production-Ready AI
                </span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-3 h-3 rounded-full bg-accent group-hover:w-4 group-hover:h-4 transition-all"></div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  Enterprise Secure
                </span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-3 h-3 rounded-full bg-primary/60 group-hover:w-4 group-hover:h-4 transition-all"></div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  Proven Results
                </span>
              </div>
            </div>
          </div>

          {/* Enhanced right side with animated dashboard and stats */}
          <div
            className={`hidden md:flex items-center justify-center ${isVisible ? "animate-slideInLeft" : "opacity-0"}`}
          >
            <div className="relative w-full h-full group">
              {/* Outer glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 rounded-3xl blur-3xl opacity-40 group-hover:opacity-70 transition-all duration-300"></div>

              {/* Dashboard container */}
              <div className="relative bg-gradient-to-br from-card to-muted rounded-3xl aspect-square flex items-center justify-center overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 border border-border/50 p-6">
                {/* Animated background elements */}
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

                {/* Main dashboard image with parallax */}
                <div
                  className="relative w-full h-full flex flex-col items-center justify-center gap-8 text-center"
                  style={{
                    transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
                    transition: "transform 0.1s ease-out",
                  }}
                >
                  <img
                    src="/modern-ai-dashboard-with-analytics-and-data-visual.jpg"
                    alt="AI Dashboard Interface with Real-time Analytics"
                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500 shadow-2xl"
                  />

                  {/* Floating stat cards */}
                  <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold animate-float-slow shadow-lg backdrop-blur">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <span>+340% ROI</span>
                    </div>
                  </div>

                  <div
                    className="absolute bottom-4 left-4 bg-accent/90 text-accent-foreground px-4 py-2 rounded-lg text-sm font-semibold animate-float-slow shadow-lg backdrop-blur"
                    style={{ animationDelay: "1s" }}
                  >
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      <span>Real-time Analytics</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

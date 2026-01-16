"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { TrendingUp, Users, Zap, Target } from "lucide-react"

interface Stat {
  icon: React.ReactNode
  label: string
  value: string
  subtext: string
  trend: string
}

const stats: Stat[] = [
  {
    icon: <TrendingUp className="w-8 h-8" />,
    label: "Average ROI",
    value: "340%",
    subtext: "in first year",
    trend: "+85% vs industry avg",
  },
  {
    icon: <Users className="w-8 h-8" />,
    label: "Active Clients",
    value: "150+",
    subtext: "across industries",
    trend: "Growing monthly",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    label: "Time Saved",
    value: "2.4M+",
    subtext: "hours annually",
    trend: "For all clients combined",
  },
  {
    icon: <Target className="w-8 h-8" />,
    label: "Success Rate",
    value: "98.5%",
    subtext: "project completion",
    trend: "Consistent excellence",
  },
]

export default function ResultsDashboard() {
  const [counters, setCounters] = useState({
    roi: 0,
    clients: 0,
    hours: 0,
    success: 0,
  })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Animated counter effect
  useEffect(() => {
    if (!isVisible) return

    const targets = { roi: 340, clients: 150, hours: 2400000, success: 98.5 }
    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      setCounters({
        roi: Math.floor(targets.roi * progress),
        clients: Math.floor(targets.clients * progress),
        hours: Math.floor(targets.hours * progress),
        success: Number((targets.success * progress).toFixed(1)),
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible])

  const displayedStats = [
    {
      ...stats[0],
      value: `${counters.roi}%`,
    },
    {
      ...stats[1],
      value: `${counters.clients}+`,
    },
    {
      ...stats[2],
      value: `${(counters.hours / 1000000).toFixed(1)}M+`,
    },
    {
      ...stats[3],
      value: `${counters.success}%`,
    },
  ]

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-r from-primary/5 to-accent/5 border-y border-border/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">Proven Results at Scale</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Measurable impact across hundreds of deployments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedStats.map((stat, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-scaleIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                {/* Icon with glow effect */}
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                  <div className="text-primary group-hover:scale-110 transition-transform">{stat.icon}</div>
                </div>

                {/* Value - animated */}
                <div>
                  <p className="text-4xl md:text-5xl font-bold text-foreground tabular-nums">{stat.value}</p>
                  <p className="text-sm text-muted-foreground font-medium mt-1">{stat.subtext}</p>
                </div>

                {/* Label and trend */}
                <div className="pt-2 border-t border-border/30">
                  <p className="text-sm font-semibold text-foreground mb-1">{stat.label}</p>
                  <p className="text-xs text-primary font-medium">{stat.trend}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Breakdown by industry */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fadeInUp">
          <div className="bg-card rounded-2xl p-6 border border-border/50 text-center">
            <p className="text-sm text-muted-foreground font-medium mb-2">Top Industry</p>
            <p className="text-2xl font-bold text-foreground">Financial Services</p>
            <p className="text-xs text-muted-foreground mt-1">45% of projects</p>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border/50 text-center">
            <p className="text-sm text-muted-foreground font-medium mb-2">Fastest Deployment</p>
            <p className="text-2xl font-bold text-foreground">14 Days</p>
            <p className="text-xs text-muted-foreground mt-1">Custom AI solution</p>
          </div>
          <div className="bg-card rounded-2xl p-6 border border-border/50 text-center">
            <p className="text-sm text-muted-foreground font-medium mb-2">Highest ROI</p>
            <p className="text-2xl font-bold text-foreground">820%</p>
            <p className="text-xs text-muted-foreground mt-1">First 18 months</p>
          </div>
        </div>
      </div>
    </section>
  )
}

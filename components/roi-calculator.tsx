"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

interface CalculatorResult {
  weeklyCost: number
  annualSavings: number
  roi: number
  paybackMonths: number
}

export default function ROICalculator() {
  const [teamSize, setTeamSize] = useState(20)
  const [hourlyRate, setHourlyRate] = useState(50)
  const [manualTasksPerWeek, setManualTasksPerWeek] = useState(40)
  const [result, setResult] = useState<CalculatorResult | null>(null)

  const calculateROI = () => {
    const weeklyCost = teamSize * hourlyRate * manualTasksPerWeek
    const annualCost = weeklyCost * 52
    const implementationCost = 15000 // Base implementation cost

    // AI automation reduces manual work by ~70-80%
    const automationReduction = 0.75
    const annualSavings = annualCost * automationReduction - implementationCost

    const roi = ((annualSavings / implementationCost) * 100).toFixed(0)
    const paybackMonths = (implementationCost / (annualSavings / 12)).toFixed(1)

    setResult({
      weeklyCost,
      annualSavings: Math.round(annualSavings),
      roi: Number(roi),
      paybackMonths: Number(paybackMonths),
    })
  }

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">Calculate Your AI Savings</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how much time and money your team can save with AI automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Calculator inputs */}
          <div className="space-y-8 animate-slideInLeft">
            <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-lg hover:shadow-xl transition-all">
              <label htmlFor="team-size-slider" className="block text-sm font-semibold text-foreground mb-4">
                Team Size: <span className="text-primary">{teamSize} people</span>
              </label>
              <input
                id="team-size-slider"
                type="range"
                min="5"
                max="500"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer"
                aria-label="Team size"
                aria-valuemin={5}
                aria-valuemax={500}
                aria-valuenow={teamSize}
              />

              <label htmlFor="hourly-rate-slider" className="block text-sm font-semibold text-foreground mb-4 mt-8">
                Avg Hourly Rate: <span className="text-primary">${hourlyRate}/hr</span>
              </label>
              <input
                id="hourly-rate-slider"
                type="range"
                min="20"
                max="200"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer"
                aria-label="Average hourly rate"
                aria-valuemin={20}
                aria-valuemax={200}
                aria-valuenow={hourlyRate}
              />

              <label htmlFor="manual-tasks-slider" className="block text-sm font-semibold text-foreground mb-4 mt-8">
                Manual Tasks/Week: <span className="text-primary">{manualTasksPerWeek} hours</span>
              </label>
              <input
                id="manual-tasks-slider"
                type="range"
                min="5"
                max="100"
                value={manualTasksPerWeek}
                onChange={(e) => setManualTasksPerWeek(Number(e.target.value))}
                className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer"
                aria-label="Manual tasks per week in hours"
                aria-valuemin={5}
                aria-valuemax={100}
                aria-valuenow={manualTasksPerWeek}
              />

              <Button
                onClick={calculateROI}
                size="lg"
                className="w-full mt-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all group"
              >
                Calculate Savings
                <Zap className="w-4 h-4 ml-2 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Results display */}
          <div className="animate-slideInRight">
            {result ? (
              <div className="space-y-6">
                {/* Main result cards */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl p-8 border border-primary/30 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                  <div className="text-center space-y-2">
                    <p className="text-muted-foreground text-sm font-medium">Annual Savings</p>
                    <p className="text-4xl md:text-5xl font-bold text-primary">
                      ${(result.annualSavings / 1000).toFixed(1)}K
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card rounded-xl p-6 border border-border/50 shadow-lg hover:shadow-lg transition-all">
                    <p className="text-muted-foreground text-sm font-medium mb-2">ROI</p>
                    <p className="text-3xl font-bold text-accent">{result.roi}%</p>
                  </div>
                  <div className="bg-card rounded-xl p-6 border border-border/50 shadow-lg hover:shadow-lg transition-all">
                    <p className="text-muted-foreground text-sm font-medium mb-2">Payback Period</p>
                    <p className="text-3xl font-bold text-primary">{result.paybackMonths} mo</p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground italic">
                  *Based on 75% automation of manual tasks and estimated implementation costs
                </p>
              </div>
            ) : (
              <div className="bg-card rounded-2xl p-12 border border-dashed border-border/50 text-center">
                <div className="space-y-4">
                  <Zap className="w-16 h-16 text-primary/30 mx-auto" />
                  <p className="text-muted-foreground">Adjust the sliders and calculate your potential AI savings</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

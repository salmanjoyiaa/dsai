"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  content: string
  rating: number
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "VP of Operations",
    company: "TechFlow Inc",
    content:
      "Dream State AI transformed our support operations. Response time decreased by 80% and customer satisfaction jumped to 94%. The ROI was evident within the first month.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "CEO",
    company: "DataViz Solutions",
    content:
      "Their custom AI solution cut our manual data processing time from 40 hours/week to 2 hours. The team is professional, responsive, and delivers on promises.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
  },
  {
    id: 3,
    name: "Emily Watson",
    role: "Product Director",
    company: "CloudScale AI",
    content:
      "Outstanding work on our computer vision system. They handled complex requirements with precision. Now we're detecting issues 99.2% accurately with zero human intervention.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
  },
  {
    id: 4,
    name: "James Park",
    role: "Founder",
    company: "StartupX Labs",
    content:
      "As an early-stage startup, we needed scalable AI solutions without breaking the bank. Dream State AI delivered an MVP in record time and continues to support our growth.",
    rating: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
  },
]

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlay(false)
  }

  const testimonial = testimonials[current]

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-muted/30 to-background overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">Trusted by Industry Leaders</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what our clients say about transforming their business with AI
          </p>
        </div>

        <div className="relative">
          {/* Main testimonial card */}
          <div className="bg-gradient-to-br from-card to-muted rounded-3xl p-8 md:p-12 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 min-h-96 flex flex-col justify-between animate-fadeInUp">
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-xl md:text-2xl leading-relaxed text-foreground mb-8 italic">"{testimonial.content}"</p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-6 border-t border-border/50">
              <img
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.name}
                className="w-14 h-14 rounded-full border border-border/50"
              />
              <div>
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 px-4">
            <div className="flex gap-2">
              <Button
                onClick={prev}
                size="icon"
                variant="outline"
                className="rounded-full border-border hover:bg-muted transition-all bg-transparent"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                onClick={next}
                size="icon"
                variant="outline"
                className="rounded-full border-border hover:bg-muted transition-all bg-transparent"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {testimonials.map((t, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrent(index)
                    setIsAutoPlay(false)
                  }}
                  className={`h-2 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                    index === current ? "bg-primary w-8" : "bg-border w-2 hover:bg-muted-foreground"
                  }`}
                  role="tab"
                  aria-selected={index === current}
                  aria-label={`View testimonial from ${t.name}, ${t.role} at ${t.company}`}
                />
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex gap-4 items-center">
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Certified by</p>
                <div className="flex gap-2 mt-1">
                  <span className="text-xs font-semibold text-primary">G2</span>
                  <span className="text-xs font-semibold text-accent">SOC 2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Counter */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            {current + 1} of {testimonials.length}
          </div>
        </div>
      </div>
    </section>
  )
}

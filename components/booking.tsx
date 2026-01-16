"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react"
import { Calendar, ArrowRight, Check, Clock, Users } from "lucide-react"

interface TimeSlot {
  time: string
  available: boolean
}

const TIME_SLOTS: TimeSlot[] = [
  { time: "9:00 AM", available: true },
  { time: "10:00 AM", available: true },
  { time: "11:00 AM", available: false },
  { time: "2:00 PM", available: true },
  { time: "3:00 PM", available: true },
  { time: "4:00 PM", available: false },
]

export default function Booking() {
  const [step, setStep] = useState<"form" | "calendar" | "confirmation">("form")
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    project: "",
  })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getAvailableDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() + i)
      const formatted = date.toISOString().split("T")[0]
      const dayName = date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
      dates.push({ value: formatted, label: dayName })
    }
    return dates
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.company && formData.projectType) {
      setStep("calendar")
    }
  }

  const handleConfirmBooking = () => {
    if (selectedDate && selectedTime) {
      // TODO: Backend Integration - Send booking data to calendar API (Cal.com, Calendly)
      // TODO: Send confirmation email to user via email service (Resend, SendGrid)
      // Example: await fetch('/api/bookings', { method: 'POST', body: JSON.stringify({ ...formData, date: selectedDate, time: selectedTime }) })
      console.log("Booking confirmed:", { ...formData, date: selectedDate, time: selectedTime })
      setStep("confirmation")
    }
  }

  const availableDates = getAvailableDates()

  return (
    <section className="bg-background py-20 relative overflow-hidden">
      {/* Background animations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute top-20 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl opacity-30 animate-float-slow"></div>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-12">
          {["form", "calendar", "confirmation"].map((s, idx) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  step === s
                    ? "bg-primary text-primary-foreground scale-110"
                    : ["form", "calendar"].includes(step) && ["calendar", "confirmation"].includes(s)
                      ? "bg-muted text-muted-foreground"
                      : step === "confirmation" && s !== "form"
                        ? "bg-primary text-primary-foreground"
                        : "bg-primary/20 text-primary"
                }`}
              >
                {step === "confirmation" && ["form", "calendar"].includes(s) ? <Check className="w-5 h-5" /> : idx + 1}
              </div>
              {idx < 2 && (
                <div
                  className={`w-12 h-1 mx-2 rounded-full transition-all ${
                    ["form", "calendar"].includes(step) && !["form"].includes(s) ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Step */}
        {step === "form" && (
          <Card
            className={`p-8 md:p-12 border-primary/20 shadow-xl hover:shadow-2xl transition-all duration-300 ${isVisible ? "animate-scaleIn" : "opacity-0"}`}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-floatingBadge">
                <Calendar className="w-4 h-4" />
                Book Your AI Consultation
              </div>
              <h2 className="text-balance text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Transform Your Business with AI?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Tell us about your AI project and schedule a time that works best
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border-border focus-visible:ring-primary/30 focus-visible:border-primary transition-all duration-300"
                />
                <Input
                  placeholder="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="border-border focus-visible:ring-primary/30 focus-visible:border-primary transition-all duration-300"
                />
              </div>

              <Input
                placeholder="Company Name"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="border-border focus-visible:ring-primary/30 focus-visible:border-primary transition-all duration-300"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  aria-label="Select AI Solution Type"
                  className="px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Select AI Solution Type</option>
                  <option value="custom">Custom AI Development</option>
                  <option value="automation">Automation & Workflows</option>
                  <option value="chatbot">AI Chatbot/Agent</option>
                  <option value="analytics">Data Analytics</option>
                  <option value="vision">Computer Vision</option>
                  <option value="mvp">AI MVP for Startup</option>
                </select>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  required
                  aria-label="Select Estimated Budget"
                  className="px-4 py-2 bg-muted border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                >
                  <option value="">Estimated Budget</option>
                  <option value="under25">Under $25k</option>
                  <option value="25-50">$25k - $50k</option>
                  <option value="50-100">$50k - $100k</option>
                  <option value="100plus">$100k+</option>
                </select>
              </div>

              <Textarea
                placeholder="Tell us about your AI project and what you're looking to achieve..."
                name="project"
                value={formData.project}
                onChange={handleChange}
                className="border-border focus-visible:ring-primary/30 focus-visible:border-primary transition-all duration-300 resize-none"
                rows={5}
              />

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                Next: Choose Time
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </Card>
        )}

        {/* Calendar Step */}
        {step === "calendar" && (
          <Card className="p-8 md:p-12 border-primary/20 shadow-xl animate-scaleIn">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Choose Your Preferred Time</h2>
              <p className="text-lg text-muted-foreground">30-minute consultation call with our AI experts</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Date picker */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground text-lg">Select Date</h3>
                <div className="grid grid-cols-2 gap-2">
                  {availableDates.map((date) => (
                    <button
                      key={date.value}
                      onClick={() => setSelectedDate(date.value)}
                      className={`p-4 rounded-xl border transition-all hover:scale-105 ${
                        selectedDate === date.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-card border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="font-semibold text-sm">{date.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time picker */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground text-lg">Select Time (EST)</h3>
                <div className="grid grid-cols-2 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && setSelectedTime(slot.time)}
                      disabled={!slot.available}
                      className={`p-4 rounded-xl border transition-all flex items-center justify-center gap-2 ${
                        !slot.available
                          ? "bg-muted border-border/50 text-muted-foreground cursor-not-allowed opacity-50"
                          : selectedTime === slot.time
                            ? "bg-primary text-primary-foreground border-primary hover:scale-105"
                            : "bg-card border-border hover:border-primary/30 hover:scale-105"
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      <span className="font-semibold text-sm">{slot.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Meeting details preview */}
            {selectedDate && selectedTime && (
              <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 animate-slideInRight">
                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Your Scheduled Consultation</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      at {selectedTime}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>30-minute video call</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              <Button
                onClick={() => setStep("form")}
                variant="outline"
                size="lg"
                className="flex-1 border-border hover:bg-muted"
              >
                Back
              </Button>
              <Button
                onClick={handleConfirmBooking}
                disabled={!selectedDate || !selectedTime}
                size="lg"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg group disabled:opacity-50"
              >
                Confirm Booking
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>
        )}

        {/* Confirmation Step */}
        {step === "confirmation" && (
          <Card className="p-8 md:p-12 border-primary/20 shadow-xl animate-scaleIn text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 animate-pulse">
              <Check className="w-8 h-8 text-primary" />
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Consultation Scheduled!</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Thank you! We've scheduled your consultation. A confirmation email will be sent to{" "}
                <span className="font-semibold text-foreground">{formData.email}</span>
              </p>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border/50 text-left space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-semibold text-foreground">
                  {new Date(selectedDate!).toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}{" "}
                  at {selectedTime}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Duration:</span>
                <span className="font-semibold text-foreground">30 minutes</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Format:</span>
                <span className="font-semibold text-foreground">Video Call (Zoom)</span>
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <p className="text-sm text-muted-foreground">
                You can also add this to your calendar or reschedule anytime
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  variant="outline"
                  className="border-border hover:bg-muted bg-transparent"
                  onClick={() => {
                    // Generate Google Calendar URL
                    const date = new Date(selectedDate!)
                    const [hours, minutes] = selectedTime!.includes("PM")
                      ? [parseInt(selectedTime!) + 12, 0]
                      : [parseInt(selectedTime!), 0]
                    date.setHours(hours, minutes, 0, 0)
                    const endDate = new Date(date.getTime() + 30 * 60000) // 30 min meeting

                    const formatDate = (d: Date) => d.toISOString().replace(/-|:|\.\d+/g, "")
                    const title = encodeURIComponent("Dream State AI Consultation")
                    const details = encodeURIComponent(
                      `AI Consultation with Dream State AI\n\nName: ${formData.name}\nCompany: ${formData.company}\nProject Type: ${formData.projectType}`
                    )
                    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${formatDate(date)}/${formatDate(endDate)}&details=${details}`
                    window.open(calendarUrl, "_blank")
                  }}
                  aria-label="Add consultation to Google Calendar"
                >
                  Add to Calendar
                </Button>
                <Button
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  aria-label="Return to homepage"
                >
                  Go Home
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  )
}

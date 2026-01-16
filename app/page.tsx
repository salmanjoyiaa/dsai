import Header from "@/components/header"
import Hero from "@/components/hero"
import TrustBadges from "@/components/trust-badges"
import Services from "@/components/services"
import ROICalculator from "@/components/roi-calculator"
import ProcessTimeline from "@/components/process-timeline"
import ResultsDashboard from "@/components/results-dashboard"
import CaseStudies from "@/components/case-studies"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import Why from "@/components/why"
import Booking from "@/components/booking"
import Footer from "@/components/footer"
import AIChatbot from "@/components/ai-chatbot"

export const metadata = {
  title: "Dream State AI | Intelligent AI Systems for Real Business Results",
  description:
    "End-to-end AI solutions, automation, and AI agents designed for scalability, accuracy, and impact. Book a free AI consultation with our expert team.",
}

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TrustBadges />
      <Services />
      <ROICalculator />
      <div id="results">
        <ResultsDashboard />
      </div>
      <ProcessTimeline />
      <CaseStudies />
      <TestimonialsCarousel />
      <Why />
      <div id="booking">
        <Booking />
      </div>
      <Footer />
      <AIChatbot />
    </main>
  )
}

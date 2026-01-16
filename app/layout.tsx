import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dream State AI | Intelligent AI Systems for Real Business Results",
  description:
    "End-to-end AI solutions, automation, and AI agents designed for scalability, accuracy, and impact. Book a free AI consultation with our expert team.",
  keywords: [
    "AI development",
    "custom AI solutions",
    "AI automation",
    "machine learning",
    "AI consulting",
    "enterprise AI",
    "computer vision",
    "data analytics",
    "AI chatbots",
    "business automation",
  ],
  generator: "v0.app",
  applicationName: "Dream State AI",
  creator: "Dream State AI",
  publisher: "Dream State AI",
  authors: [{ name: "Dream State AI", url: "https://dreamstateai.com" }],
  category: "Technology",
  classification: "Business",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://dreamstateai.com",
    title: "Dream State AI | Intelligent AI Systems for Real Business Results",
    description:
      "End-to-end AI solutions, automation, and AI agents that drive measurable business impact. Book a free consultation.",
    siteName: "Dream State AI",
    images: [
      {
        url: "https://dreamstateai.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dream State AI - Intelligent AI Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dream State AI | Intelligent AI Systems for Real Business Results",
    description: "End-to-end AI solutions, automation, and AI agents that drive measurable business impact.",
    creator: "@dreamstateai",
    images: ["https://dreamstateai.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://dreamstateai.com",
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/icon-light-32x32.png",
        sizes: "32x32",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        sizes: "32x32",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: "/favicon.svg",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
}

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6366f1" },
    { media: "(prefers-color-scheme: dark)", color: "#818cf8" },
  ],
  userScalable: true,
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.dicebear.com" crossOrigin="anonymous" />

        {/* JSON-LD Structured Data for Organization */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Dream State AI",
            url: "https://dreamstateai.com",
            logo: "https://dreamstateai.com/logo.svg",
            description:
              "End-to-end AI solutions, automation, and AI agents designed for scalability, accuracy, and impact.",
            sameAs: [
              "https://linkedin.com/company/dreamstateai",
              "https://twitter.com/dreamstateai",
              "https://github.com/dreamstateai",
            ],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Customer Service",
              email: "contact@dreamstateai.com",
            },
          })}
        </script>

        {/* JSON-LD Structured Data for Local Business */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Dream State AI",
            image: "https://dreamstateai.com/logo.svg",
            description: "AI Development and Consulting Services",
            url: "https://dreamstateai.com",
            telephone: "+1-800-AI-DREAM",
            priceRange: "$$",
            areaServed: "US",
            availableLanguage: "en",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              ratingCount: "150",
            },
          })}
        </script>

        {/* JSON-LD Structured Data for Service */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Custom AI Development",
            provider: {
              "@type": "Organization",
              name: "Dream State AI",
              url: "https://dreamstateai.com",
            },
            description:
              "End-to-end custom AI solutions including automation, AI agents, computer vision, and data analytics.",
            areaServed: "US",
            availableChannel: {
              "@type": "ServiceChannel",
              serviceUrl: "https://dreamstateai.com",
            },
          })}
        </script>
      </head>
      <body className={`${_geist.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

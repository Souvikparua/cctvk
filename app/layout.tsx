import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Chatbot } from "@/components/chatbot"
import { CookieConsent } from "@/components/cookie-consent"
import "./globals.css"

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Cygnatrix IT Solutions | Building Smart Digital Solutions for the Future",
  description:
    "Leading IT solutions provider offering web development, mobile apps, UI/UX design, cloud solutions, AI automation, and maintenance services for startups and enterprises.",
  keywords:
    "IT solutions, web development, mobile app development, cloud solutions, AI automation, digital transformation",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
        <Chatbot />
        <WhatsAppFloat />
        <CookieConsent />
      </body>
    </html>
  )
}

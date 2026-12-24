import type { Metadata } from "next"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "Yusuf Mirzoev | React Developer",
  description: "Portfolio of Yusuf Mirzoev — React, Next.js and TypeScript developer.",
  openGraph: {
    title: "Yusuf Mirzoev | Developer Portfolio",
    description: "Building modern web applications.",
    type: "website"
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}

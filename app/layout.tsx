import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingShell } from "@/components/floating-shell"
import './globals.css'


const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Tanmoy Ganguly | Data Engineer",
  description: "Data engineering, reliable pipelines, research and open-source projects. Explore my work and technical writing.",
  metadataBase: new URL("https://www.xanmoy.dev"), 

  openGraph: {
    title: "Tanmoy Ganguly | Data Engineer",
    description: "Data engineering, reliable pipelines, research and open-source projects. Explore my work and technical writing.",
    url: "https://www.xanmoy.dev",
    siteName: "Tanmoy Ganguly",
    images: [
      {
        url: "/api/social-card?v=2", 
        width: 1200,
        height: 630,
        alt: "xanmoy — I build with data",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Tanmoy Ganguly | Data Engineer",
    description: "Data engineering, reliable pipelines, research and open-source projects. Explore my work and technical writing.",
    images: ["/api/social-card?v=2"], 
    creator: "@xanmoy",
  },
}




export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Tanmoy Ganguly",
              "url": "https://www.xanmoy.dev",
              "sameAs": [
                "https://github.com/xanmoy",
                "https://twitter.com/xanmoy",
                "https://www.linkedin.com/in/xanmoy"
              ],
              "jobTitle": "Data Engineer",
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": "Maulana Abul Kalam Azad University of Technology"
              }
            })
          }}
        />

        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow">{children}</div>
            <Footer />
            <FloatingShell />
          </div>

        </ThemeProvider>
      </body>
    </html>
  )
}



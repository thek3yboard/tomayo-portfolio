import type React from "react"
import type { Metadata } from "next"
import { Inter, Roboto_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { notFound } from "next/navigation"
import { languages } from "@/lib/i18n"
import "../globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const robotoMono = Roboto_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-roboto" })

export const metadata: Metadata = {
  title: "Tomás Ceballos - Portfolio",
  description: "Jr Graphic Designer, UX/UI Designer, Editor",
}

// ✅ helps Next know /en and /es exist at build/dev time
export function generateStaticParams() {
  return languages.map((lang) => ({ lang }))
}

// ✅ async layout (fixes the “params is a Promise” error)
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }> | { lang: string }
}) {
  const resolved = await Promise.resolve(params)
  const lang = resolved.lang

  if (!languages.includes(lang as any)) {
    notFound()
  }

  return (
    <html lang={lang}>
      <body className={`${inter.variable} ${robotoMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import { Lexend } from "next/font/google"
import "./globals.css"

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
})

export const metadata: Metadata = {
  title: "VivaSort - Sua sorte está a um clique de distância",
  description:
    "Participe dos melhores sorteios online com total segurança e transparência. Milhares de prêmios esperando por você.",
  keywords: "sorteios, rifas, prêmios, sorte, online, seguro, transparente",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${lexend.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}

import type { Metadata } from "next"
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { YandexMetrika } from "./_components/YandexMetrika"
import { MailRuPixel } from "./_components/MailRuPixel"

const inter = Inter({
  variable: "--font-body-face",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin", "cyrillic"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Nikita Kapylov — Full-stack Developer",
  description:
    "Portfolio: Full-stack developer (Node.js, Express, Sequelize, PostgreSQL, MongoDB, React/Next.js). Projects, experience, stack, and contacts.",
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
        <YandexMetrika />
        <MailRuPixel />
      </body>
    </html>
  )
}

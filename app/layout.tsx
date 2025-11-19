import type { Metadata } from 'next'
import { Playfair_Display, Montserrat } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Luxe Estate Properties | Premium Real Estate Solutions',
  description: 'Discover exceptional luxury properties and find your dream home with Luxe Estate Properties. Expert real estate services for discerning clients.',
  keywords: 'luxury real estate, premium properties, luxury homes, estate properties',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased bg-gradient-to-br from-slate-50 via-white to-slate-100 text-gray-900">
        {children}
      </body>
    </html>
  )
}

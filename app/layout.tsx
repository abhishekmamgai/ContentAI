import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Bricolage_Grotesque, JetBrains_Mono, Geist } from 'next/font/google'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-instrument',
  style: ['normal', 'italic'],
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '500', '700', '800'],
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'ContentAI by ASK Tech — Indian Market AI Content Generator',
  description: 'AI Content. Indian Market. Zero Friction. Generate Instagram, LinkedIn, and more with ContentAI by ASK Tech.',
  generator: 'v3.0',
  keywords: ['ASK Tech', 'ContentAI', 'AI content generator', 'social media marketing', 'India', 'Hinglish AI'],
  authors: [{ name: 'ASK Tech', url: 'https://ask-phi-five.vercel.app/' }],
  icons: {
    icon: '/contentai-logo.png',
    apple: '/contentai-logo.png',
  },
  openGraph: {
    title: 'ContentAI — Content that converts, in seconds.',
    description: 'Generate platform-ready marketing content with AI. Free to start.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#FAFAF7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${bricolage.variable} ${geist.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased bg-[#FAFAF7] text-[#0C0C14] overflow-x-hidden cursor-none">
        {children}
      </body>
    </html>
  )
}

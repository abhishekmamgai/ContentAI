'use client'

import { CustomCursor } from '@/components/custom-cursor'
import { ToastProvider } from '@/components/toast-notification'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Generator } from '@/components/generator'
import { Features } from '@/components/features'
import { HowItWorks } from '@/components/how-it-works'
import { Pricing } from '@/components/pricing'
import { Footer } from '@/components/footer'

export default function ContentAI() {
  return (
    <ToastProvider>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Generator />
        <Features />
        <HowItWorks />
        <Pricing />
      </main>
      <Footer />
    </ToastProvider>
  )
}

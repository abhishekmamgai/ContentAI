'use client'

import { useInView } from './use-in-view'

export function CTASection() {
  const { ref: ctaRef, inView: ctaInView } = useInView()

  return (
    <section className="bg-[#0A0A0F] text-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(26,86,255,0.02)] to-transparent pointer-events-none" />

      <div ref={ctaRef} className={`relative reveal ${ctaInView ? 'in' : ''}`}>
        <div className="max-w-[1200px] mx-auto px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[rgba(26,86,255,0.1)] border border-[rgba(26,86,255,0.2)] px-4 py-2 rounded-full text-[12px] font-medium text-[#4D7EFF] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4D7EFF] animate-pulse" />
              Start creating better content today
            </div>
            <h2 className="font-display text-[clamp(32px,5vw,52px)] font-bold tracking-[-2px] leading-[1.1] mb-5">
              Ready to transform your <br />
              <span className="bg-gradient-to-r from-[#1A56FF] via-[#7B68EE] to-[#9B59B6] bg-clip-text text-transparent">content strategy?</span>
            </h2>
            <p className="text-[#8B8B9B] text-[16px] leading-[1.7] mb-8 max-w-xl mx-auto">
              Join 10,000+ marketers and creators who use ContentAI to generate engaging content in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#generator"
                className="gradient-bg px-8 py-4 rounded-xl text-[15px] font-bold shadow-[0_4px_20px_rgba(26,86,255,0.3)] hover:shadow-[0_8px_32px_rgba(26,86,255,0.4)] hover:-translate-y-0.5 transition-all cursor-none"
              >
                Start generating free
              </a>
              <a
                href="#pricing"
                className="border border-[rgba(255,255,255,0.15)] px-8 py-4 rounded-xl text-[15px] font-semibold text-[#CCC] hover:border-[rgba(255,255,255,0.3)] hover:text-white transition-all cursor-none"
              >
                View pricing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

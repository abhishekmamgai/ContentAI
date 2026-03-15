'use client'

import { useInView } from './use-in-view'

const STEPS = [
  {
    num: '1',
    title: 'Describe your idea',
    desc: "Tell the AI what you're promoting. A product, service, event, or just a thought. A sentence is enough."
  },
  {
    num: '2',
    title: 'Pick platform & tone',
    desc: "Select where you're posting and how you want to sound. The AI adapts everything for that platform's specific format."
  },
  {
    num: '3',
    title: 'Copy & publish',
    desc: 'Your content appears in seconds. Copy it, tweak if you want, and post. Or regenerate for a fresh angle.'
  },
]

export function HowItWorks() {
  const { ref: eyebrowRef, inView: eyebrowInView } = useInView()
  const { ref: headingRef, inView: headingInView } = useInView()
  const { ref: stepsRef, inView: stepsInView } = useInView()
  
  return (
    <section className="py-20 md:py-[100px] px-5 md:px-12 bg-[#FAFAF7]">
      <div className="max-w-[1100px] mx-auto">
        <div ref={eyebrowRef} className={`text-[11px] md:text-xs font-semibold tracking-[1.5px] uppercase text-[#A0A0B0] mb-3.5 flex items-center gap-2 justify-center reveal ${eyebrowInView ? 'in' : ''}`}>
          <span className="w-5 h-[1.5px] bg-gradient-to-r from-[#1A56FF] to-[#7C3AFF] rounded-sm" />
          Process
        </div>
        <h2 ref={headingRef} className={`font-display text-[32px] md:text-[clamp(32px,4vw,52px)] font-bold tracking-[-1.5px] md:tracking-[-2px] leading-[1.1] mb-10 md:mb-[52px] text-center reveal delay-1 ${headingInView ? 'in' : ''}`}>
          Three steps.<br /><em className="font-normal text-[#6B6B7B] not-italic">Infinite content.</em>
        </h2>
        
        <div 
          ref={stepsRef}
          className={`flex flex-col md:grid md:grid-cols-3 bg-[rgba(0,0,0,0.07)] border border-[rgba(0,0,0,0.07)] rounded-[20px] overflow-hidden max-w-[900px] mx-auto reveal delay-2 ${stepsInView ? 'in' : ''}`}
          style={{ gap: '1px' }}
        >
          {STEPS.map((step) => (
            <div key={step.num} className="bg-white py-10 px-9 relative">
              <div className="font-serif text-[64px] md:text-[72px] font-normal italic text-[rgba(26,86,255,0.1)] leading-none mb-4 tracking-[-3px]">
                {step.num}
              </div>
              <div className="font-display text-[18px] font-bold mb-2.5 tracking-[-0.3px]">
                {step.title}
              </div>
              <div className="text-[13.5px] text-[#6B6B7B] leading-[1.65] font-light">
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

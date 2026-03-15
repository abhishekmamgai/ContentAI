'use client'

import { useInView } from './use-in-view'

const FEATURES = [
  {
    n: '01',
    icon: '🧠',
    title: 'Real Gemini AI',
    desc: "Google's Gemini 1.5 Flash — not templates, not spinners. Every output is genuinely AI-written for your exact input."
  },
  {
    n: '02',
    icon: '🎯',
    title: 'Platform-Native',
    desc: "Instagram captions are different from LinkedIn posts. Our prompts are tuned for each platform's tone, format, and algorithm."
  },
  {
    n: '03',
    icon: '🌏',
    title: 'Hindi + Hinglish',
    desc: 'India-first. Write content for 600M+ internet users in their language. Devanagari, Roman Hindi, or natural Hinglish.'
  },
  {
    n: '04',
    icon: '🎨',
    title: 'Image Prompts',
    desc: 'Every post generates a ready-to-use Midjourney or DALL·E prompt. Your visuals, sorted in one click.'
  },
  {
    n: '05',
    icon: '🔓',
    title: 'No Account Needed',
    desc: 'Bring your own free Gemini API key. No signup, no credit card, no data sent to our servers. Full privacy.'
  },
  {
    n: '06',
    icon: '⚡',
    title: 'Sub-5s Generation',
    desc: 'Gemini Flash is built for speed. From blank page to publish-ready copy in under five seconds, consistently.'
  },
]

function FeatureCard({ feature, delay }: { feature: typeof FEATURES[0]; delay: number }) {
  const { ref, inView } = useInView()
  
  return (
    <div 
      ref={ref}
      className={`feat-card bg-[#FAFAF7] border border-[rgba(0,0,0,0.07)] rounded-[20px] py-9 px-[30px] transition-all duration-300 relative overflow-hidden reveal ${inView ? 'in' : ''} group hover:border-[rgba(26,86,255,0.15)] hover:bg-white hover:-translate-y-1.5 hover:shadow-[0_4px_16px_rgba(0,0,0,0.06),0_20px_52px_rgba(0,0,0,0.06)]`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1A56FF] to-[#7C3AFF] scale-x-0 origin-left transition-transform duration-[350ms] group-hover:scale-x-100" />
      
      <div className="font-display text-[40px] font-extrabold text-[rgba(0,0,0,0.05)] leading-none mb-2 tracking-[-2px]">
        {feature.n}
      </div>
      <div className="w-[46px] h-[46px] rounded-xl mb-5 flex items-center justify-center text-xl bg-gradient-to-br from-[rgba(26,86,255,0.08)] to-[rgba(124,58,255,0.08)] border border-[rgba(26,86,255,0.1)]">
        {feature.icon}
      </div>
      <div className="font-display text-[19px] font-bold tracking-[-0.5px] mb-2.5">
        {feature.title}
      </div>
      <div className="text-sm text-[#6B6B7B] leading-[1.7] font-light">
        {feature.desc}
      </div>
    </div>
  )
}

export function Features() {
  const { ref: eyebrowRef, inView: eyebrowInView } = useInView()
  const { ref: headingRef, inView: headingInView } = useInView()
  const { ref: subRef, inView: subInView } = useInView()
  
  return (
    <section className="py-20 md:py-[100px] px-5 md:px-12 bg-white" id="features">
      <div className="max-w-[1100px] mx-auto">
        <div ref={eyebrowRef} className={`text-[11px] md:text-xs font-semibold tracking-[1.5px] uppercase text-[#A0A0B0] mb-3.5 flex items-center gap-2 reveal ${eyebrowInView ? 'in' : ''}`}>
          <span className="w-5 h-[1.5px] bg-gradient-to-r from-[#1A56FF] to-[#7C3AFF] rounded-sm" />
          Why ContentAI
        </div>
        <h2 ref={headingRef} className={`font-display text-[32px] md:text-[clamp(32px,4vw,52px)] font-bold tracking-[-1.5px] md:tracking-[-2px] leading-[1.1] mb-3 reveal delay-1 ${headingInView ? 'in' : ''}`}>
          Built for creators<br /><em className="font-normal text-[#6B6B7B] not-italic">who mean business.</em>
        </h2>
        <p ref={subRef} className={`text-[15px] md:text-base text-[#6B6B7B] font-light mb-10 md:mb-[52px] reveal delay-2 ${subInView ? 'in' : ''}`}>
          Every feature has a reason. No bloat, no noise.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.n} feature={feature} delay={0.06 * (i + 1)} />
          ))}
        </div>
      </div>
    </section>
  )
}

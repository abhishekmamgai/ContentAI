'use client'

import { useInView } from './use-in-view'
import { useToast } from './toast-notification'

const PLANS = [
  {
    tier: 'Free',
    price: '0',
    cycle: 'Forever free',
    limit: '5 generations/day',
    features: [
      '5 AI generations per day',
      'All 6 social platforms',
      'English, Hindi, Hinglish',
      'Copy & download content',
      'Image prompt generator',
      'No account required',
    ],
    cta: 'Start Free',
    featured: false,
    color: '#6B6B7B',
  },
  {
    tier: 'Pro',
    price: '1,499',
    cycle: 'per month',
    limit: '10 generations/day',
    badge: 'Most Popular',
    features: [
      '10 AI generations per day',
      '5 brand voice profiles',
      '30-day content calendar',
      'Analytics-backed insights',
      'Priority email support',
      'Team access (3 seats)',
    ],
    cta: 'Start Pro Trial',
    featured: true,
    color: '#1A56FF',
  },
  {
    tier: 'Agency',
    price: '3,999',
    cycle: 'per month',
    limit: '15 generations/day',
    features: [
      '15 AI generations per day',
      '20 brand profiles',
      'White-label dashboard',
      'REST API access',
      'Dedicated account manager',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    featured: false,
    color: '#7C3AFF',
  },
]

function PlanCard({ plan, onAction }: { plan: typeof PLANS[0]; onAction: () => void }) {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }
  
  return (
    <div className={`plan relative bg-white rounded-[24px] p-8 transition-all duration-300 flex flex-col ${
      plan.featured 
        ? 'border-2 border-[#1A56FF] shadow-[0_8px_40px_rgba(26,86,255,0.15)] scale-[1.02] z-10' 
        : 'border border-[rgba(0,0,0,0.08)] hover:border-[rgba(0,0,0,0.15)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
    } hover:-translate-y-1`}>
      
      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#1A56FF] to-[#7C3AFF] text-white text-[11px] font-bold py-1.5 px-4 rounded-full whitespace-nowrap tracking-wide shadow-[0_4px_16px_rgba(26,86,255,0.35)]">
          {plan.badge}
        </div>
      )}
      
      {/* Tier */}
      <div className="flex items-center gap-2.5 mb-5">
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center text-lg text-white"
          style={{ backgroundColor: plan.color }}
        >
          {plan.tier === 'Free' ? '✦' : plan.tier === 'Pro' ? '⚡' : '🚀'}
        </div>
        <div>
          <div className="text-[15px] font-bold text-[#1a1a1a] tracking-tight">{plan.tier}</div>
          <div className="text-[11px] font-medium text-[#888] tracking-wide">{plan.limit}</div>
        </div>
      </div>
      
      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-[18px] font-semibold text-[#888]">₹</span>
          <span className="font-display text-[52px] font-bold tracking-[-3px] leading-none text-[#0C0C14]">{plan.price}</span>
        </div>
        <div className="text-[13px] text-[#888] mt-1">{plan.cycle}</div>
      </div>
      
      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[rgba(0,0,0,0.08)] to-transparent mb-6" />
      
      {/* Features */}
      <ul className="list-none flex flex-col gap-3.5 mb-8 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="text-[13.5px] text-[#4a4a4a] flex gap-3 items-start leading-[1.4]">
            <span 
              className="w-[18px] h-[18px] rounded-full flex items-center justify-center text-[10px] text-white flex-shrink-0 mt-[1px]"
              style={{ backgroundColor: plan.color }}
            >
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>
      
      {/* CTA Button */}
      <button 
        onClick={plan.tier === 'Free' ? () => scrollTo('#generator') : onAction}
        className={`w-full py-3.5 rounded-xl font-sans text-[14px] font-bold transition-all cursor-none ${
          plan.featured 
            ? 'bg-gradient-to-r from-[#1A56FF] to-[#4D7EFF] border-none text-white shadow-[0_4px_20px_rgba(26,86,255,0.3)] hover:shadow-[0_8px_32px_rgba(26,86,255,0.45)] hover:-translate-y-[2px]' 
            : 'border-2 border-[rgba(0,0,0,0.1)] bg-white text-[#1a1a1a] hover:border-[#1A56FF] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.03)]'
        }`}
      >
        {plan.cta} →
      </button>
    </div>
  )
}

export function Pricing() {
  const { toast } = useToast()
  const { ref: eyebrowRef, inView: eyebrowInView } = useInView()
  const { ref: headingRef, inView: headingInView } = useInView()
  const { ref: subRef, inView: subInView } = useInView()
  const { ref: gridRef, inView: gridInView } = useInView()
  
  const handleProAction = () => toast('Pro coming soon!', '🚀')
  const handleAgencyAction = () => toast('Reaching sales team...', '📩')
  
  return (
    <section className="py-20 md:py-24 px-5 md:px-12 bg-[#FAFAF7]" id="pricing">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <div ref={eyebrowRef} className={`text-[11px] font-bold tracking-[2px] uppercase text-[#1A56FF] mb-4 flex items-center gap-2 justify-center reveal ${eyebrowInView ? 'in' : ''}`}>
            <span className="w-6 h-[2px] bg-gradient-to-r from-[#1A56FF] to-[#7C3AFF] rounded-full" />
            Pricing Plans
            <span className="w-6 h-[2px] bg-gradient-to-l from-[#1A56FF] to-[#7C3AFF] rounded-full" />
          </div>
          <h2 ref={headingRef} className={`font-display text-[32px] md:text-[clamp(36px,4.5vw,56px)] font-bold tracking-[-1.5px] md:tracking-[-2.5px] leading-[1.1] mb-4 reveal delay-1 ${headingInView ? 'in' : ''}`}>
            Simple, transparent pricing
          </h2>
          <p ref={subRef} className={`text-[15px] md:text-[17px] text-[#6B6B7B] max-w-[480px] mx-auto leading-[1.6] reveal delay-2 ${subInView ? 'in' : ''}`}>
            Start free with 5 generations per day. Upgrade to Pro or Agency for more power.
          </p>
        </div>
        
        <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start reveal delay-3 ${gridInView ? 'in' : ''}`}>
          {PLANS.map((plan) => (
            <PlanCard 
              key={plan.tier} 
              plan={plan} 
              onAction={plan.tier === 'Pro' ? handleProAction : handleAgencyAction}
            />
          ))}
        </div>
        
        {/* Trust badges */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-12 md:mt-14 text-[13px] text-[#999]">
          <div className="flex items-center gap-2">
            <span className="text-[#22C55E]">✓</span>
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#22C55E]">✓</span>
            Cancel anytime
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#22C55E]">✓</span>
            7-day money back
          </div>
        </div>
      </div>
    </section>
  )
}

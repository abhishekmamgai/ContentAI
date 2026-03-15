'use client'

import { useEffect, useState } from 'react'
import { Hero3D } from './hero-3d'

function AnimatedCounter({ id, end, suffix, duration }: { id: string; end: number; suffix: string; duration: number }) {
  const [value, setValue] = useState(0)
  
  useEffect(() => {
    const step = end / (duration / 16)
    let current = 0
    const timer = setInterval(() => {
      current = Math.min(current + step, end)
      setValue(Math.floor(current))
      if (current >= end) clearInterval(timer)
    }, 16)
    
    return () => clearInterval(timer)
  }, [end, duration])
  
  return (
    <span>
      {value.toLocaleString('en-IN')}{suffix}
    </span>
  )
}

export function Hero() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }
  
  return (
    <section className="min-h-screen flex flex-col md:grid md:grid-cols-2 items-center pt-24 md:pt-16 px-5 md:px-12 gap-12 md:gap-0 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_70%_at_80%_50%,rgba(26,86,255,0.05)_0%,transparent_70%),radial-gradient(ellipse_40%_40%_at_20%_80%,rgba(124,58,255,0.04)_0%,transparent_60%)]" />
      
      <div className="md:pr-10 relative z-[1]">
        {/* Badge */}
        <div 
          className="inline-flex items-center gap-2 border border-[rgba(0,0,0,0.1)] bg-white py-1.5 pl-2 pr-4 rounded-full text-[11px] md:text-xs font-medium text-[#6B6B7B] mb-6 md:mb-9 shadow-[0_1px_4px_rgba(0,0,0,0.06)] opacity-0 animate-fade-up"
          style={{ animationDelay: '0.15s', animationFillMode: 'both' }}
        >
          <div className="w-[22px] h-[22px] gradient-bg rounded-full flex items-center justify-center text-[10px] text-white font-bold">
            ✦
          </div>
          Powered by Gemini — Free to start
        </div>
        
        {/* H1 */}
        <h1 
          className="font-serif text-[52px] md:text-[clamp(56px,6.5vw,96px)] font-normal italic leading-[0.95] tracking-[-1.5px] md:tracking-[-3px] text-[#0C0C14] mb-7 opacity-0 animate-fade-up"
          style={{ animationDelay: '0.25s', animationFillMode: 'both' }}
        >
          Content that<br />
          <span className="gradient-text not-italic">actually</span><br />
          converts.
        </h1>
        
        {/* Subtext */}
        <p 
          className="text-[15px] md:text-[17px] leading-[1.6] md:leading-[1.7] text-[#6B6B7B] font-light max-w-[440px] mb-10 md:mb-11 opacity-0 animate-fade-up"
          style={{ animationDelay: '0.35s', animationFillMode: 'both' }}
        >
          Generate Instagram, LinkedIn, Twitter & more content in seconds. Hindi, Hinglish, English. No signup. 10 free generations.
        </p>
        
        {/* CTAs */}
        <div 
          className="flex flex-col sm:flex-row gap-3 opacity-0 animate-fade-up"
          style={{ animationDelay: '0.45s', animationFillMode: 'both' }}
        >
          <button 
            onClick={() => scrollTo('#generator')}
            className="w-full sm:w-auto font-sans text-[15px] font-semibold rounded-xl transition-all py-3.5 px-8 border-none gradient-bg text-white shadow-[0_4px_20px_rgba(26,86,255,0.32)] flex items-center justify-center gap-2 hover:-translate-y-[2px] hover:shadow-[0_8px_36px_rgba(26,86,255,0.45)] cursor-none"
          >
            Generate your first post
            <span>→</span>
          </button>
          <button 
            onClick={() => scrollTo('#features')}
            className="w-full sm:w-auto font-sans text-[15px] font-medium rounded-xl transition-all py-3.5 px-7 border-[1.5px] border-[rgba(0,0,0,0.12)] bg-transparent text-[#0C0C14] hover:border-[rgba(0,0,0,0.22)] hover:bg-[rgba(0,0,0,0.02)] cursor-none"
          >
            See how it works
          </button>
        </div>
        
        {/* Stats */}
        <div 
          className="grid grid-cols-2 md:flex md:gap-8 mt-12 md:mt-[52px] pt-9 border-t border-[rgba(0,0,0,0.07)] opacity-0 animate-fade-up gap-y-6"
          style={{ animationDelay: '0.55s', animationFillMode: 'both' }}
        >
          <div>
            <div className="font-display text-[22px] md:text-[26px] font-bold tracking-[-1px] text-[#0C0C14]">
              <AnimatedCounter id="s1" end={10} suffix="M+" duration={2000} />
            </div>
            <div className="text-[10px] md:text-xs text-[#A0A0B0] mt-[2px]">Posts generated</div>
          </div>
          <div>
            <div className="font-display text-[22px] md:text-[26px] font-bold tracking-[-1px] text-[#0C0C14]">
              <AnimatedCounter id="s2" end={52000} suffix="+" duration={2400} />
            </div>
            <div className="text-[10px] md:text-xs text-[#A0A0B0] mt-[2px]">Active creators</div>
          </div>
          <div>
            <div className="font-display text-[22px] md:text-[26px] font-bold tracking-[-1px] text-[#0C0C14]">
              <AnimatedCounter id="s3" end={6} suffix="" duration={1200} />
            </div>
            <div className="text-[10px] md:text-xs text-[#A0A0B0] mt-[2px]">Platforms</div>
          </div>
        </div>
      </div>
      
      <div className="hidden md:block">
        <Hero3D />
      </div>
    </section>
  )
}

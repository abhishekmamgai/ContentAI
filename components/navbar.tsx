'use client'

import Link from 'next/link'

export function Navbar() {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] h-16 flex items-center px-12 bg-[rgba(250,250,247,0.82)] backdrop-blur-[18px] saturate-[180%] border-b border-[rgba(0,0,0,0.07)] animate-slide-down">
      <Link href="/" className="flex items-center gap-2.5 no-underline group hover:opacity-90 transition-opacity">
        <img 
          src="/contentai-logo.png" 
          alt="ContentAI Logo" 
          className="h-8 w-8 object-contain drop-shadow-[0_4px_8px_rgba(26,86,255,0.25)]"
        />
        <div className="flex flex-col">
          <span className="font-display text-[17px] font-bold text-[#0C0C14] tracking-tight leading-none">
            ContentAI
          </span>
          <span className="text-[10px] text-[#6B6B7B] font-medium mt-[1px]">
            by ASK Tech
          </span>
        </div>
      </Link>
      
      <div className="flex gap-1 mx-auto">
        <button 
          onClick={() => scrollTo('#generator')}
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Generator
        </button>
        <Link 
          href="/templates"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Templates
        </Link>
        <Link 
          href="/blog"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Blog
        </Link>
        <button 
          onClick={() => scrollTo('#pricing')}
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Pricing
        </button>
        <Link 
          href="/about"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          About
        </Link>
      </div>
      
      <div className="flex items-center gap-2.5">
        <button 
          onClick={() => scrollTo('#generator')}
          className="font-sans text-sm font-medium rounded-[10px] transition-all py-2 px-[18px] border border-[rgba(0,0,0,0.12)] bg-transparent text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Sign in
        </button>
        <button 
          onClick={() => scrollTo('#generator')}
          className="font-sans text-sm font-semibold rounded-[10px] transition-all py-[9px] px-5 border-none gradient-bg text-white shadow-[0_4px_14px_rgba(26,86,255,0.3)] hover:shadow-[0_6px_24px_rgba(26,86,255,0.5)] hover:-translate-y-[1px] cursor-none"
        >
          Try free →
        </button>
      </div>
    </nav>
  )
}

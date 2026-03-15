'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  
  const closeMenu = () => setIsMenuOpen(false)
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] h-16 flex items-center px-5 md:px-12 bg-[rgba(250,250,247,0.82)] backdrop-blur-[18px] saturate-[180%] border-b border-[rgba(0,0,0,0.07)] animate-slide-down">
      <Link href="/" className="flex items-center gap-2.5 no-underline group hover:opacity-90 transition-opacity">
        <img 
          src="/contentai-logo.png" 
          alt="ContentAI Logo" 
          className="h-7 w-7 md:h-8 md:w-8 object-contain drop-shadow-[0_4px_8px_rgba(26,86,255,0.25)]"
        />
        <div className="flex flex-col">
          <span className="font-display text-[15px] md:text-[17px] font-bold text-[#0C0C14] tracking-tight leading-none">
            ContentAI
          </span>
          <span className="text-[9px] md:text-[10px] text-[#6B6B7B] font-medium mt-[1px]">
            by ASK Tech
          </span>
        </div>
      </Link>
      
      {/* Desktop Links */}
      <div className="hidden md:flex gap-1 mx-auto">
        <Link 
          href="/#generator"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Generator
        </Link>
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
        <Link 
          href="/#pricing"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          Pricing
        </Link>
        <Link 
          href="/about"
          className="text-[14.5px] font-normal text-[#6B6B7B] no-underline px-4 py-[7px] rounded-lg transition-all hover:text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none"
        >
          About
        </Link>
      </div>
      
      <div className="flex items-center gap-2 md:gap-2.5 ml-auto md:ml-0">
        <Link 
          href="/#generator"
          className="hidden md:block font-sans text-sm font-medium rounded-[10px] transition-all py-2 px-[18px] border border-[rgba(0,0,0,0.12)] bg-transparent text-[#0C0C14] hover:bg-[rgba(0,0,0,0.04)] cursor-none no-underline"
        >
          Sign in
        </Link>
        <Link 
          href="/#generator"
          className="font-sans text-[13px] md:text-sm font-semibold rounded-[10px] transition-all py-2 md:py-[9px] px-3.5 md:px-5 border-none gradient-bg text-white shadow-[0_4px_14px_rgba(26,86,255,0.3)] hover:shadow-[0_6px_24px_rgba(26,86,255,0.5)] hover:-translate-y-[1px] cursor-none no-underline"
        >
          Try free <span className="hidden md:inline">→</span>
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex md:hidden w-9 h-9 items-center justify-center rounded-lg bg-[rgba(0,0,0,0.03)] border border-[rgba(0,0,0,0.06)] text-[#0C0C14] transition-all hover:bg-[rgba(0,0,0,0.06)]"
        >
          {isMenuOpen ? (
            <span className="text-xl leading-none">✕</span>
          ) : (
            <span className="text-xl leading-none">☰</span>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-[rgba(0,0,0,0.08)] shadow-[0_15px_30px_rgba(0,0,0,0.1)] flex flex-col p-5 gap-1 animate-fade-in md:hidden">
          <Link 
            href="/#generator"
            onClick={closeMenu}
            className="w-full text-left py-3.5 px-4 rounded-xl text-[15px] font-medium text-[#0C0C14] hover:bg-[rgba(0,0,0,0.03)] flex items-center justify-between no-underline"
          >
            Generator
            <span className="text-[#BBB]">→</span>
          </Link>
          <Link 
            href="/templates"
            onClick={() => setIsMenuOpen(false)}
            className="w-full text-left py-3.5 px-4 rounded-xl text-[15px] font-medium text-[#0C0C14] hover:bg-[rgba(0,0,0,0.03)] flex items-center justify-between no-underline"
          >
            Templates
            <span className="text-[#BBB]">→</span>
          </Link>
          <Link 
            href="/blog"
            onClick={() => setIsMenuOpen(false)}
            className="w-full text-left py-3.5 px-4 rounded-xl text-[15px] font-medium text-[#0C0C14] hover:bg-[rgba(0,0,0,0.03)] flex items-center justify-between no-underline"
          >
            Blog
            <span className="text-[#BBB]">→</span>
          </Link>
          <Link 
            href="/#pricing"
            onClick={closeMenu}
            className="w-full text-left py-3.5 px-4 rounded-xl text-[15px] font-medium text-[#0C0C14] hover:bg-[rgba(0,0,0,0.03)] flex items-center justify-between no-underline"
          >
            Pricing
            <span className="text-[#BBB]">→</span>
          </Link>
          <Link 
            href="/about"
            onClick={() => setIsMenuOpen(false)}
            className="w-full text-left py-3.5 px-4 rounded-xl text-[15px] font-medium text-[#0C0C14] hover:bg-[rgba(0,0,0,0.03)] flex items-center justify-between no-underline"
          >
            About
            <span className="text-[#BBB]">→</span>
          </Link>
          <div className="h-px bg-[rgba(0,0,0,0.06)] my-2" />
          <Link 
            href="/#generator"
            onClick={closeMenu}
            className="w-full text-center py-3.5 rounded-xl text-[15px] font-bold border border-[rgba(0,0,0,0.1)] text-[#0C0C14] no-underline"
          >
            Sign in
          </Link>
        </div>
      )}
    </nav>
  )
}


'use client'

import React, { useState } from 'react'
import { useInView } from './use-in-view'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { ref: footerRef, inView: footerInView } = useInView()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const footerLinks = {
    Product: [
      { label: 'Generator', href: '/#generator' },
      { label: 'Templates', href: '/templates' },
      { label: 'Blog', href: '/blog' },
      { label: 'Pricing', href: '/#pricing' },
    ],
    Resources: [
      { label: 'Documentation', href: '#' },
      { label: 'Tutorials', href: '#' },
      { label: 'Case Studies', href: '#' },
    ],
    Company: [
      { label: 'About', href: '/about' },
      { label: 'Instagram', href: 'https://www.instagram.com/infoasktech?igsh=MTF4czQ2MmdrZzVsMw==' },
      { label: 'Website', href: 'https://ask-phi-five.vercel.app/' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  }

  return (
    <footer className="bg-[#0A0A0F] text-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(26,86,255,0.02)] to-transparent pointer-events-none" />

      {/* Main Footer */}
      <div ref={footerRef} className={`relative reveal ${footerInView ? 'in' : ''}`}>
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="md:col-span-2 lg:col-span-2 flex flex-col items-center md:items-start text-center md:text-left">
              <div className="font-display text-[24px] font-extrabold flex items-center gap-3 mb-5">
                <img 
                  src="/contentai-logo.png" 
                  alt="ContentAI Logo" 
                  className="w-10 h-10 object-contain drop-shadow-[0_4px_12px_rgba(26,86,255,0.3)]"
                />
                ContentAI
              </div>
              <p className="text-[#8B8B9B] text-[14.5px] leading-[1.75] mb-8 max-w-[340px]">
                AI-powered content generation built for the Indian market. Create scroll-stopping social media content in Hindi, English, and Hinglish.
              </p>

              {/* Newsletter */}
              <div className="mb-10 w-full max-w-[340px]">
                <p className="text-[13px] font-semibold mb-3.5 text-[#CCC]">Get weekly content tips</p>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 bg-[#15151D] border border-[rgba(255,255,255,0.08)] rounded-lg px-4 py-3 text-[13px] text-white placeholder:text-[#555] focus:outline-none focus:border-[#1A56FF] focus:bg-[#1a1a25] transition-all cursor-none"
                  />
                  <button
                    type="submit"
                    className="gradient-bg px-6 py-3 rounded-lg text-[13px] font-bold hover:opacity-90 transition-opacity whitespace-nowrap cursor-none"
                  >
                    {subscribed ? 'Subscribed!' : 'Subscribe'}
                  </button>
                </form>
              </div>

              {/* Social Links */}
              <div className="flex gap-2.5 justify-center md:justify-start">
                {[
                  { name: 'Twitter', icon: '𝕏' },
                  { name: 'LinkedIn', icon: 'in' },
                  { name: 'Instagram', icon: '◎' },
                  { name: 'YouTube', icon: '▶' },
                  { name: 'Discord', icon: '◈' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.name === 'Instagram' ? 'https://www.instagram.com/infoasktech?igsh=MTF4czQ2MmdrZzVsMw==' : '#'}
                    className="w-10 h-10 bg-[#15151D] border border-[rgba(255,255,255,0.06)] rounded-lg flex items-center justify-center text-[#6B6B7B] hover:text-white hover:bg-[#1C1C28] hover:border-[rgba(255,255,255,0.12)] transition-all cursor-none"
                    title={social.name}
                  >
                    <span className="text-[13px] font-semibold">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:contents gap-y-10 gap-x-5 lg:gap-8 lg:col-span-4">
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="text-[11px] font-bold text-[#888] mb-5 uppercase tracking-[1.5px]">
                    {category}
                  </h4>
                  <ul className="space-y-3.5">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-[14px] text-[#8B8B9B] hover:text-white transition-colors cursor-none"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.2)]">
          <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-5">
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center md:justify-start gap-x-4 md:gap-x-6 gap-y-3 text-[13px] text-[#6B6B7B] text-center md:text-left">
              <span>© 2026 ContentAI by ASK Tech</span>
              <span className="hidden sm:inline text-[#222]">•</span>
              <span>Made with ❤️ in India</span>
              <span className="hidden sm:inline text-[#222]">•</span>
              <span>New Delhi & Gurgaon</span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href="mailto:Infoasktechbusiness@gmail.com"
                className="text-[13px] text-[#8B8B9B] hover:text-white transition-colors font-medium cursor-none"
              >
                Infoasktechbusiness@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

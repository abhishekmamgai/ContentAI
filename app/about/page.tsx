'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CustomCursor } from '@/components/custom-cursor'
import { Instrument_Serif } from 'next/font/google'
import Link from 'next/link'

const serif = Instrument_Serif({ weight: '400', subsets: ['latin'], style: 'italic' })

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAF7] min-h-screen font-sans">
      <CustomCursor />
      <Navbar />
      
      <main className="pt-28 md:pt-32 pb-20 md:pb-24 px-5 md:px-12 max-w-[1200px] mx-auto overflow-hidden">
        {/* Hero */}
        <section className="text-center mb-16 md:mb-24 animate-fade-up">
          <h1 className="font-serif text-[44px] md:text-[clamp(44px,6vw,84px)] italic leading-[1.1] md:leading-[1] text-[#0C0C14] mb-6 md:mb-8 tracking-[-1.5px] md:tracking-[-2px]">
            We build AI tools for <br />
            <span className="gradient-text not-italic">Indian creators</span>
          </h1>
          <p className="text-[17px] md:text-[20px] text-[#6B6B7B] font-light max-w-[700px] mx-auto leading-[1.6]">
            ASK Tech makes world-class AI accessible to every Indian business, creator, and marketer. 
            Zero friction, maximum impact.
          </p>
        </section>

        {/* Stats Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10 md:gap-8 mb-20 md:mb-32 py-12 border-y border-[rgba(0,0,0,0.07)] text-center">
          {[
            { label: "Posts Generated", val: "10M+" },
            { label: "Creators", val: "52k+" },
            { label: "Languages", val: "3" },
            { label: "Platforms", val: "6" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-[28px] md:text-[36px] font-display font-bold text-[#0C0C14] tracking-tight">{stat.val}</div>
              <div className="text-[11px] md:text-[13px] text-[#A0A0B0] uppercase tracking-widest font-semibold mt-1">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Mission */}
        <section className="grid md:grid-cols-2 gap-16 items-start mb-20 md:mb-32">
          <div>
            <h2 className="text-[28px] md:text-[32px] font-display font-extrabold text-[#0C0C14] mb-6 tracking-tight">Our Mission</h2>
            <div className="space-y-6 text-[15px] md:text-[17px] text-[#6B6B7B] font-light leading-[1.8]">
              <p>
                India is home to the world's most dynamic creator economy. But for too long, 
                AI tools have been built for the Western market, ignoring the nuances of 
                local context, Hinglish communication, and cultural relevance.
              </p>
              <p>
                At ContentAI by ASK Tech, we are on a mission to democratize AI content for 
                every Indian entrepreneur. By bridging the gap between high-end AI models 
                and local market needs, we ensure that zero friction stands between you and your growth.
              </p>
            </div>
          </div>
          <div className="bg-white p-7 md:p-10 rounded-[28px] md:rounded-[32px] border border-[rgba(0,0,0,0.06)] shadow-[0_30px_60px_rgba(0,0,0,0.03)]">
            <h3 className="text-[19px] md:text-[20px] font-display font-extrabold text-[#0C0C14] mb-8">Get in touch</h3>
            <div className="space-y-6">
              <div>
                <div className="text-[11px] md:text-[12px] text-[#A0A0B0] uppercase tracking-wider mb-1 font-bold">Email</div>
                <a href="mailto:Infoasktechbusiness@gmail.com" className="text-[15px] md:text-[16px] text-[#1A56FF] font-medium no-underline hover:opacity-80 transition-opacity break-all sm:break-normal">
                  Infoasktechbusiness@gmail.com
                </a>
              </div>
              <div>
                <div className="text-[11px] md:text-[12px] text-[#A0A0B0] uppercase tracking-wider mb-1 font-bold">Instagram</div>
                <a href="https://www.instagram.com/infoasktech?igsh=MTF4czQ2MmdrZzVsMw==" className="text-[15px] md:text-[16px] text-[#1A56FF] font-medium no-underline hover:opacity-80 transition-opacity">
                  @Infoasktech
                </a>
              </div>
              <div>
                <div className="text-[11px] md:text-[12px] text-[#A0A0B0] uppercase tracking-wider mb-1 font-bold">Locations</div>
                <div className="text-[15px] md:text-[16px] text-[#0C0C14] font-medium">New Delhi & Gurgaon, India</div>
              </div>
            </div>
            
            <Link 
              href="/#generator"
              className="mt-10 md:mt-12 w-full inline-flex items-center justify-center py-4 rounded-xl text-[16px] font-bold gradient-bg text-white shadow-[0_10px_30px_rgba(26,86,255,0.3)] transition-all hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(26,86,255,0.4)] no-underline"
            >
              Try ContentAI Free →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

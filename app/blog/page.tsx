'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CustomCursor } from '@/components/custom-cursor'

import Link from 'next/link'

const blogPosts = [
  {
    title: "How to Write Viral Instagram Posts in 2026",
    category: "Instagram",
    date: "March 2026",
    readTime: "5 min read",
    description: "Master the new algorithm and trends of 2026 to make your Instagram content go viral every single time.",
    idea: "Write a viral Instagram post strategy for my brand in 2026."
  },
  {
    title: "LinkedIn Strategy for Indian Startups",
    category: "LinkedIn",
    date: "March 2026",
    readTime: "4 min read",
    description: "Build authority and attract leads on LinkedIn with a content strategy tailored specifically for the Indian ecosystem.",
    idea: "Create a LinkedIn content strategy for an Indian D2C startup."
  },
  {
    title: "Why Hinglish Marketing Works",
    category: "Strategy",
    date: "March 2026",
    readTime: "6 min read",
    description: "Discover why blending Hindi and English is the ultimate way to connect with the modern Indian consumer base.",
    idea: "Write a Hinglish marketing campaign for a local fashion brand."
  },
  {
    title: "10 Content Ideas for D2C Brands",
    category: "Ideas",
    date: "March 2026",
    readTime: "3 min read",
    description: "Struggling with what to post? Here are 10 proven content hooks that drive engagement for D2C brands in India.",
    idea: "Generate 10 content hooks for my skincare D2C brand."
  },
  {
    title: "AI vs Human Content: What Converts More?",
    category: "AI",
    date: "March 2026",
    readTime: "7 min read",
    description: "An in-depth analysis of how AI-generated content performs against human-written copy in conversion rates.",
    idea: "Analyze AI vs human content conversion for my next ad campaign."
  },
  {
    title: "30-Day Social Media Calendar Template",
    category: "Templates",
    date: "March 2026",
    readTime: "4 min read",
    description: "Download our free social media calendar template to plan your entire month of content in just 30 minutes.",
    idea: "Create a 30-day social media calendar for a new tech gadget."
  }
]

export default function BlogPage() {
  return (
    <div className="bg-[#FAFAF7] min-h-screen font-sans">
      <CustomCursor />
      <Navbar />
      
      <main className="pt-28 md:pt-32 pb-20 md:pb-24 px-5 md:px-12 max-w-[1200px] mx-auto overflow-hidden">
        <div className="text-center mb-12 md:mb-20 animate-fade-up">
          <h1 className="font-serif text-[44px] md:text-[clamp(44px,5vw,72px)] italic leading-[1.1] text-[#0C0C14] mb-6 tracking-[-1.5px]">
            Content Marketing <span className="gradient-text not-italic">Blog</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#6B6B7B] font-light max-w-[600px] mx-auto leading-relaxed">
            Insights for Indian creators and marketers to scale their content game with AI and strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {blogPosts.map((post, idx) => (
            <div 
              key={idx}
              className="group bg-white border border-[rgba(0,0,0,0.06)] rounded-[24px] p-7 md:p-8 transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:-translate-y-1 reveal in"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="bg-[rgba(26,86,255,0.08)] text-[#1A56FF] text-[10px] md:text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="text-[11px] md:text-[12px] text-[#A0A0B0]">
                  {post.date}
                </span>
              </div>
              <h3 className="text-[19px] md:text-[20px] font-display font-extrabold leading-[1.4] text-[#0C0C14] mb-4 group-hover:text-[#1A56FF] transition-colors">
                {post.title}
              </h3>
              <p className="text-[14px] md:text-[14.5px] text-[#6B6B7B] leading-[1.6] line-clamp-2 mb-6 font-light">
                {post.description}
              </p>
              <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-[rgba(0,0,0,0.04)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] md:text-[12px] text-[#A0A0B0]">{post.readTime}</span>
                  <a href="#" className="text-[13px] md:text-[14px] font-bold tracking-tight text-[#1A56FF] no-underline flex items-center gap-1 hover:gap-2 transition-all">
                    Read More <span>→</span>
                  </a>
                </div>
                <Link 
                  href={`/?idea=${encodeURIComponent(post.idea)}#generator`}
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-lg text-[12px] font-bold bg-[#1A56FF10] text-[#1A56FF] border border-transparent transition-all hover:bg-[#1A56FF] hover:text-white no-underline"
                >
                  Try this idea in Generator
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

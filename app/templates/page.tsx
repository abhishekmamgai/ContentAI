'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CustomCursor } from '@/components/custom-cursor'
import Link from 'next/link'

const templates = [
  { 
    name: "Product Launch", 
    platform: "Instagram", 
    color: "#E4405F", 
    desc: "Announce your new product with a bang",
    prompt: "I am launching a new product. Create an exciting product launch post that highlights the key benefits and creates a sense of urgency."
  },
  { 
    name: "Festival Greeting", 
    platform: "Facebook", 
    color: "#1877F2", 
    desc: "Engage on festivals like Diwali, Holi",
    prompt: "Write a warm and engaging festival greeting post for my brand. It should feel authentic and connect with the audience's celebration mood."
  },
  { 
    name: "Job Opening", 
    platform: "LinkedIn", 
    color: "#0A66C2", 
    desc: "Attract top talent professionally",
    prompt: "We are hiring! Create a professional LinkedIn post for a new job opening that outlines the role, requirements, and why someone should join our team."
  },
  { 
    name: "Customer Win", 
    platform: "Instagram", 
    color: "#E4405F", 
    desc: "Share customer success stories",
    prompt: "Share a customer success story or a 'win'. Focus on the problem we solved and the positive outcome for the customer."
  },
  { 
    name: "Behind the Scenes", platform: "Instagram", color: "#E4405F", desc: "Show your team and process",
    prompt: "Give my audience a look behind the scenes. Describe our team's process or a typical day in the office in an engaging way."
  },
  { 
    name: "Flash Sale", platform: "WhatsApp", color: "#25D366", desc: "Create urgency for limited offers",
    prompt: "Create a short and punchy WhatsApp message for a flash sale. It must create immediate urgency and have a clear call to action."
  },
  { 
    name: "Brand Story", platform: "LinkedIn", color: "#0A66C2", desc: "Share your founder journey",
    prompt: "Tell the story of how our brand started. Focus on the founder's vision and the challenges we overcome to reach where we are today."
  },
  { 
    name: "Educational Thread", platform: "Twitter", color: "#000000", desc: "Teach your audience something valuable",
    prompt: "Create an educational thread series. Break down a complex topic into simple, digestible steps for my audience."
  },
]

export default function TemplatesPage() {
  return (
    <div className="bg-[#FAFAF7] min-h-screen font-sans">
      <CustomCursor />
      <Navbar />
      
      <main className="pt-28 md:pt-32 pb-20 md:pb-24 px-5 md:px-12 max-w-[1200px] mx-auto overflow-hidden">
        <div className="text-center mb-12 md:mb-20 animate-fade-up">
          <h1 className="font-serif text-[44px] md:text-[clamp(44px,5vw,72px)] italic leading-[1.1] text-[#0C0C14] mb-6 tracking-[-1.5px]">
            Content <span className="gradient-text not-italic">Templates</span>
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#6B6B7B] font-light max-w-[600px] mx-auto leading-relaxed">
            Ready-made frameworks for every occasion. Plug and play for instant results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.map((tpl, idx) => (
            <div 
              key={idx}
              className="bg-white border border-[rgba(0,0,0,0.06)] rounded-[20px] p-6 transition-all hover:shadow-[0_15px_35px_rgba(0,0,0,0.03)] hover:border-[rgba(26,86,255,0.2)] group"
            >
              <div 
                className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 border"
                style={{ borderColor: tpl.color + '40', color: tpl.color, backgroundColor: tpl.color + '10' }}
              >
                {tpl.platform}
              </div>
              <h3 className="text-[18px] font-display font-extrabold text-[#0C0C14] mb-3 group-hover:text-[#1A56FF] transition-colors">
                {tpl.name}
              </h3>
              <p className="text-[13.5px] text-[#6B6B7B] leading-[1.6] mb-8 font-light">
                {tpl.desc}
              </p>
              <Link 
                href={`/?idea=${encodeURIComponent(tpl.prompt)}#generator`}
                className="w-full inline-flex items-center justify-center py-2.5 rounded-lg text-[13px] font-bold bg-[#FAFAF7] border border-[rgba(0,0,0,0.06)] text-[#0C0C14] transition-all group-hover:bg-[#1A56FF] group-hover:text-white group-hover:border-[#1A56FF] no-underline"
              >
                Use Template →
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}

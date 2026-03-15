'use client'

import { useState, useRef, useEffect, useCallback, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useToast } from './toast-notification'
import { useInView } from './use-in-view'

const PLATFORMS = [
  { value: 'Instagram', label: '📸 Instagram' },
  { value: 'LinkedIn', label: '💼 LinkedIn' },
  { value: 'Twitter / X', label: '𝕏 Twitter' },
  { value: 'Facebook', label: '📘 Facebook' },
  { value: 'YouTube', label: '▶ YouTube' },
  { value: 'WhatsApp Business', label: '💬 WhatsApp' },
]

const TONES = [
  { value: 'Engaging & Viral', label: '🔥 Viral' },
  { value: 'Professional', label: '💼 Pro' },
  { value: 'Funny & Witty', label: '😄 Funny' },
  { value: 'Educational', label: '📚 Edu' },
  { value: 'Inspirational', label: '✨ Inspire' },
  { value: 'Storytelling', label: '📖 Story' },
]

const LANGUAGES = [
  { value: 'English', label: '🇬🇧 English' },
  { value: 'Hindi (Devanagari or Roman script)', label: '🇮🇳 Hindi' },
  { value: 'Hinglish — natural mix of Hindi and English in Roman script', label: '🌟 Hinglish' },
]

const LENGTHS = [
  { value: 'short (50–80 words)', label: 'Short' },
  { value: 'medium (100–150 words)', label: 'Medium' },
  { value: 'long (200–250 words)', label: 'Long' },
]

const MAX_USES = 10

interface Message {
  id: string
  type: 'user' | 'ai'
  content: string
  platform?: string
  tone?: string
  language?: string
  words?: number
  time?: string
}

function GeneratorInner() {
  const { toast } = useToast()
  const searchParams = useSearchParams()
  const [idea, setIdea] = useState('')
  const [platform, setPlatform] = useState('Instagram')
  const [tone, setTone] = useState('Engaging & Viral')
  const [language, setLanguage] = useState('English')
  const [length, setLength] = useState('short (50–80 words)')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [uses, setUses] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const lastTextRef = useRef('')
  const typeTimerRef = useRef<NodeJS.Timeout | null>(null)
  const chatRef = useRef<HTMLDivElement>(null)
  
  const { ref: sectionRef, inView } = useInView()
  const { ref: eyebrowRef, inView: eyebrowInView } = useInView()
  const { ref: headingRef, inView: headingInView } = useInView()
  const { ref: shellRef, inView: shellInView } = useInView()
  
  const usagePercent = (uses / MAX_USES) * 100
  const isLimitReached = uses >= MAX_USES
  const remaining = MAX_USES - uses

  const scrollToBottom = () => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, displayedText])

  useEffect(() => {
    const ideaParam = searchParams.get('idea')
    if (ideaParam) {
      setIdea(ideaParam)
      // Focus the textarea or scroll to generator if needed
      document.getElementById('generator-input')?.focus()
    }
  }, [searchParams])
  
  const typeWrite = useCallback((text: string, msgId: string, onComplete?: () => void) => {
    setIsTyping(true)
    setDisplayedText('')
    let i = 0
    
    const step = () => {
      if (i < text.length) {
        setDisplayedText(prev => prev + text[i])
        i++
        typeTimerRef.current = setTimeout(step, Math.random() < 0.07 ? 22 : 9)
      } else {
        setIsTyping(false)
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: text } : m))
        setDisplayedText('')
        onComplete?.()
      }
    }
    step()
  }, [])
  
  const callAI = async (prompt: string): Promise<string> => {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    })
    
    if (!res.ok) {
      const e = await res.json().catch(() => ({}))
      throw new Error(e?.error || `Error ${res.status}`)
    }
    
    const d = await res.json()
    if (!d?.text) throw new Error('No content returned. Please try again.')
    return d.text.trim()
  }
  
  const handleGenerate = async () => {
    if (isLimitReached) {
      setShowModal(true)
      return
    }
    
    if (!idea.trim()) {
      setError('Please describe your product or idea first.')
      return
    }
    
    const prompt = `You are a world-class social media copywriter and content strategist specializing in the Indian market.

Create a ${platform} post for: "${idea}"

Requirements:
- Platform: ${platform} — write NATIVELY for this platform's format, vibe, and algorithm
- Tone: ${tone}
- Language: ${language}
- Length: ${length}
- Emojis: Platform-appropriate (Instagram: generous, LinkedIn: minimal, Twitter: 1-2, WhatsApp: friendly)
- Hashtags: Instagram yes (10-20), LinkedIn 3-5 max, Twitter 1-2, Facebook optional, YouTube yes, WhatsApp none
- Hinglish: blend Hindi naturally in Roman script with English — authentic, not forced
- Start with a strong hook that stops the scroll
- Include a natural CTA for the platform

Output ONLY the final post. No intro, no explanation, no quotation marks.`
    
    setLoading(true)
    setError('')
    
    if (typeTimerRef.current) {
      clearTimeout(typeTimerRef.current)
    }
    
    // Add user message
    const userMsgId = `user-${Date.now()}`
    const aiMsgId = `ai-${Date.now()}`
    
    setMessages(prev => [...prev, {
      id: userMsgId,
      type: 'user',
      content: idea,
      platform,
      tone,
      language,
    }])
    
    const t0 = Date.now()
    
    try {
      const text = await callAI(prompt)
      lastTextRef.current = text
      const secs = ((Date.now() - t0) / 1000).toFixed(1)
      const words = text.split(/\s+/).filter(Boolean).length
      
      // Add AI message placeholder
      setMessages(prev => [...prev, {
        id: aiMsgId,
        type: 'ai',
        content: '',
        platform,
        tone,
        words,
        time: secs,
      }])
      
      setUses(prev => prev + 1)
      
      typeWrite(text, aiMsgId, () => {
        toast('Content generated', '✓')
        if (uses + 1 >= MAX_USES) {
          setTimeout(() => setShowModal(true), 1600)
        }
      })
    } catch (e) {
      setError((e as Error).message)
      // Remove user message on error
      setMessages(prev => prev.filter(m => m.id !== userMsgId))
    } finally {
      setLoading(false)
    }
  }
  
  const handleImagePrompt = async () => {
    if (!lastTextRef.current) {
      setError('Generate a post first, then request an image prompt.')
      return
    }
    
    if (isLimitReached) {
      setShowModal(true)
      return
    }
    
    setLoading(true)
    setError('')
    
    const userMsgId = `user-${Date.now()}`
    const aiMsgId = `ai-${Date.now()}`
    
    setMessages(prev => [...prev, {
      id: userMsgId,
      type: 'user',
      content: 'Generate an image prompt for the last post',
      platform: 'Midjourney / DALL·E 3',
      tone: '—',
      language: '—',
    }])
    
    const t0 = Date.now()
    
    try {
      const text = await callAI(`Based on this social media post, create a detailed Midjourney/DALL·E 3 image prompt.

Post: "${lastTextRef.current}"

Write a 2–3 sentence prompt covering: main subject & composition, visual style & mood (photorealistic/illustration/3D), lighting & color palette, and technical tags (aspect ratio like --ar 4:5, quality like --q 2).

Output ONLY the image prompt. Nothing else.`)
      
      lastTextRef.current = text
      const secs = ((Date.now() - t0) / 1000).toFixed(1)
      const words = text.split(/\s+/).filter(Boolean).length
      
      setMessages(prev => [...prev, {
        id: aiMsgId,
        type: 'ai',
        content: '',
        platform: 'Image Prompt',
        tone: '—',
        words,
        time: secs,
      }])
      
      setUses(prev => prev + 1)
      
      typeWrite('🎨 Midjourney / DALL·E 3 Prompt:\n\n' + text, aiMsgId, () => {
        toast('Image prompt ready', '🎨')
      })
    } catch (e) {
      setError((e as Error).message)
      setMessages(prev => prev.filter(m => m.id !== userMsgId))
    } finally {
      setLoading(false)
    }
  }
  
  const handleCopy = (text?: string) => {
    const content = text || lastTextRef.current
    if (!content) {
      toast('Nothing to copy yet.', '⚠')
      return
    }
    navigator.clipboard.writeText(content).then(() => {
      toast('Copied to clipboard', '📋')
    })
  }
  
  const handleDownload = () => {
    if (!lastTextRef.current) {
      toast('Generate content first.', '⚠')
      return
    }
    const plat = platform.replace(/\W+/g, '-').toLowerCase()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([lastTextRef.current], { type: 'text/plain' }))
    a.download = `contentai-${plat}-${Date.now()}.txt`
    a.click()
    toast('Downloaded', '⬇')
  }
  
  const resetLimit = () => {
    setUses(0)
    setShowModal(false)
    toast('Reset! 10 more free generations', '↻')
  }
  
  useEffect(() => {
    return () => {
      if (typeTimerRef.current) {
        clearTimeout(typeTimerRef.current)
      }
    }
  }, [])
  
  const currentTypingMsgId = messages.find(m => m.type === 'ai' && m.content === '')?.id
  
  return (
    <>
      {/* Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[9998] bg-black/55 backdrop-blur-sm flex items-center justify-center transition-opacity"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false) }}
        >
          <div className="bg-white border border-[rgba(0,0,0,0.1)] rounded-[22px] p-10 max-w-[440px] w-[90%] text-center shadow-[0_40px_100px_rgba(0,0,0,0.18)] animate-scale-in">
            <div className="text-[42px] mb-3.5">🚀</div>
            <h3 className="font-display text-2xl font-bold tracking-tight mb-2.5">You've used all 10 free generations</h3>
            <p className="text-[14.5px] text-[#888] leading-[1.65] mb-6">Upgrade to ContentAI Pro for unlimited generations, brand voice training, and a 30-day content calendar.</p>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => { toast('Pro coming soon!', '✦'); setShowModal(false) }}
                className="font-sans text-[15px] font-bold rounded-xl py-3.5 border-none bg-[#1A56FF] text-white shadow-[0_4px_18px_rgba(26,86,255,0.3)] transition-all hover:-translate-y-px hover:bg-[#1245CC] hover:shadow-[0_8px_32px_rgba(26,86,255,0.42)] cursor-none"
              >
                Upgrade to Pro — ₹1,499/mo →
              </button>
              <button 
                onClick={resetLimit}
                className="font-sans text-[13.5px] font-medium rounded-xl py-3 border-[1.5px] border-[rgba(0,0,0,0.12)] bg-transparent text-[#666] transition-all hover:border-[rgba(0,0,0,0.2)] hover:text-[#1a1a1a] cursor-none"
              >
                ↻ Reset demo (10 more free)
              </button>
            </div>
          </div>
        </div>
      )}
    
      <section ref={sectionRef} className="bg-[#FAFAF8] pt-20 pb-0" id="generator">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 pb-10">
          <div ref={eyebrowRef} className={`text-[11px] font-bold tracking-[1.8px] uppercase text-[#BBB] mb-3 flex items-center gap-2 reveal ${eyebrowInView ? 'in' : ''}`}>
            <span className="w-4 h-0.5 bg-[#1A56FF] rounded-sm" />
            Live Generator
          </div>
          <h2 ref={headingRef} className={`font-display text-[28px] md:text-[clamp(28px,3.8vw,46px)] font-bold tracking-[-1.5px] md:tracking-[-2px] leading-[1.1] mb-2 reveal delay-1 ${headingInView ? 'in' : ''}`}>
            Generate. Copy. Publish.<br /><em className="font-normal text-[#BBB] not-italic font-light">Zero setup. Just generate.</em>
          </h2>
        </div>
        
        <div ref={shellRef} className={`max-w-[1200px] mx-5 md:mx-12 flex flex-col md:grid md:grid-cols-[280px_1fr] min-h-[600px] md:min-h-[680px] border border-[rgba(0,0,0,0.1)] rounded-t-[20px] overflow-hidden shadow-[0_-4px_40px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.04)] reveal delay-3 ${shellInView ? 'in' : ''}`}>
          
          {/* Sidebar */}
          <div className="bg-[#1C1C1C] flex flex-col border-b md:border-b-0 md:border-r border-[rgba(255,255,255,0.06)] max-h-[400px] md:max-h-none overflow-hidden">
            {/* Sidebar Top */}
            <div className="p-[18px_18px_14px] border-b border-[rgba(255,255,255,0.06)] flex items-center justify-between">
              <div className="flex items-center gap-2 font-display text-[15px] font-bold text-white tracking-tight">
                <div className="w-[26px] h-[26px] bg-[#1A56FF] rounded-[7px] flex items-center justify-center text-[13px] text-white">✦</div>
                ContentAI
              </div>
              <div className="bg-[rgba(26,86,255,0.15)] border border-[rgba(26,86,255,0.25)] text-[#4D7EFF] text-[11px] font-bold py-[3px] px-[9px] rounded-full font-mono">
                {uses}/{MAX_USES}
              </div>
            </div>
            
            {/* Sidebar Body */}
            <div className="flex-1 p-4 flex flex-col gap-[18px] overflow-y-auto">
              
              {/* Usage Bar */}
              <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] rounded-xl p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11.5px] font-semibold text-[#888] tracking-wide">Free generations</span>
                  <span className="text-[11.5px] font-bold text-[#4D7EFF] font-mono">{uses} / {MAX_USES}</span>
                </div>
                <div className="h-1 bg-[rgba(255,255,255,0.08)] rounded-full overflow-hidden mb-1.5">
                  <div 
                    className="h-full rounded-full transition-all duration-500 ease-out"
                    style={{ 
                      width: `${usagePercent}%`,
                      background: uses >= 4 ? 'linear-gradient(90deg,#F59E0B,#EF4444)' : 'linear-gradient(90deg,#1A56FF,#4D7EFF)'
                    }}
                  />
                </div>
                <p className={`text-[11px] ${isLimitReached ? 'text-[#EF4444]' : uses >= 4 ? 'text-[#F59E0B]' : 'text-[#555]'}`}>
                  {isLimitReached ? '🚫 Limit reached — upgrade for unlimited' : uses >= 4 ? `⚠ ${remaining} remaining` : `${MAX_USES} free uses per session`}
                </p>
              </div>
              
              {/* Platform */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#555] px-0.5">Platform</div>
                <div className="flex flex-wrap gap-[5px]">
                  {PLATFORMS.map(p => (
                    <button
                      key={p.value}
                      onClick={() => setPlatform(p.value)}
                      className={`py-[5px] px-[11px] border rounded-[7px] bg-transparent text-[12px] font-medium transition-all font-sans leading-none cursor-none ${
                        platform === p.value
                          ? 'bg-[rgba(26,86,255,0.14)] border-[rgba(26,86,255,0.4)] text-[#4D7EFF] font-bold'
                          : 'border-[rgba(255,255,255,0.09)] text-[#888] hover:border-[rgba(26,86,255,0.35)] hover:text-[#4D7EFF] hover:bg-[rgba(26,86,255,0.07)]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Tone */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#555] px-0.5">Tone</div>
                <div className="flex flex-wrap gap-[5px]">
                  {TONES.map(t => (
                    <button
                      key={t.value}
                      onClick={() => setTone(t.value)}
                      className={`py-[5px] px-[11px] border rounded-[7px] bg-transparent text-[12px] font-medium transition-all font-sans leading-none cursor-none ${
                        tone === t.value
                          ? 'bg-[rgba(26,86,255,0.14)] border-[rgba(26,86,255,0.4)] text-[#4D7EFF] font-bold'
                          : 'border-[rgba(255,255,255,0.09)] text-[#888] hover:border-[rgba(26,86,255,0.35)] hover:text-[#4D7EFF] hover:bg-[rgba(26,86,255,0.07)]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Language */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#555] px-0.5">Language</div>
                <div className="flex flex-wrap gap-[5px]">
                  {LANGUAGES.map(l => (
                    <button
                      key={l.value}
                      onClick={() => setLanguage(l.value)}
                      className={`py-[5px] px-[11px] border rounded-[7px] bg-transparent text-[12px] font-medium transition-all font-sans leading-none cursor-none ${
                        language === l.value
                          ? 'bg-[rgba(26,86,255,0.14)] border-[rgba(26,86,255,0.4)] text-[#4D7EFF] font-bold'
                          : 'border-[rgba(255,255,255,0.09)] text-[#888] hover:border-[rgba(26,86,255,0.35)] hover:text-[#4D7EFF] hover:bg-[rgba(26,86,255,0.07)]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Length */}
              <div className="flex flex-col gap-2">
                <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#555] px-0.5">Length</div>
                <div className="flex gap-[5px]">
                  {LENGTHS.map(l => (
                    <button
                      key={l.value}
                      onClick={() => setLength(l.value)}
                      className={`flex-1 py-[7px] px-1 border rounded-[7px] bg-transparent text-[12px] font-medium text-center transition-all font-sans cursor-none ${
                        length === l.value
                          ? 'bg-[rgba(26,86,255,0.14)] border-[rgba(26,86,255,0.4)] text-[#4D7EFF] font-bold'
                          : 'border-[rgba(255,255,255,0.09)] text-[#888] hover:border-[rgba(26,86,255,0.3)] hover:text-[#4D7EFF]'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Idea */}
              <div className="flex flex-col gap-2 flex-1">
                <div className="text-[10px] font-bold tracking-[1.5px] uppercase text-[#555] px-0.5">Your idea or product</div>
                <textarea
                  id="generator-input"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="E.g. An AI tool that helps Indian startups write marketing content in seconds..."
                  className="flex-1 min-h-[88px] bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.09)] rounded-[10px] py-[11px] px-[13px] font-sans text-[13px] leading-[1.6] text-[#DDD] resize-none outline-none transition-all caret-[#1A56FF] placeholder:text-[#444] focus:border-[rgba(26,86,255,0.4)] focus:bg-[rgba(255,255,255,0.07)] cursor-none"
                />
              </div>
              
              {/* Generate Button */}
              <div className="flex flex-col gap-[7px]">
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full bg-[#1A56FF] border-none text-white py-3 rounded-[10px] font-sans text-[13.5px] font-bold transition-all flex items-center justify-center gap-[7px] shadow-[0_3px_14px_rgba(26,86,255,0.3)] tracking-tight hover:enabled:bg-[#1245CC] hover:enabled:shadow-[0_6px_24px_rgba(26,86,255,0.45)] hover:enabled:-translate-y-px disabled:opacity-55 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none cursor-none"
                >
                  {loading && (
                    <div className="w-3.5 h-3.5 border-2 border-[rgba(255,255,255,0.3)] border-t-white rounded-full animate-spin" />
                  )}
                  <span>{loading ? 'Generating…' : '✦ Generate'}</span>
                </button>
                {error && (
                  <div className="bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] rounded-lg py-[9px] px-3 text-[11.5px] text-[#F87171] leading-[1.5]">
                    ⚠ {error}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Main Panel */}
          <div className="bg-white flex flex-col">
            {/* Topbar */}
            <div className="h-auto md:h-[52px] border-b border-[rgba(0,0,0,0.07)] flex flex-col md:flex-row md:items-center px-4 md:px-[22px] py-3 md:py-0 gap-3 bg-white flex-shrink-0">
              <div className="text-[13.5px] font-semibold text-[#1a1a1a] flex items-center gap-2">
                Content Generator
                <span className="bg-[#FAFAF8] border border-[rgba(0,0,0,0.08)] rounded-md py-[3px] px-2.5 text-[11px] font-semibold text-[#888] tracking-wide">Gemini 1.5</span>
                <span className={`flex items-center gap-[5px] text-[11px] text-[#BBB] transition-opacity ml-1 ${loading || isTyping ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shadow-[0_0_6px_#22C55E] animate-pulse" />
                  Generating
                </span>
              </div>
              <div className="flex gap-[5px] md:ml-auto">
                <button onClick={() => handleCopy()} title="Copy last" className="flex-1 md:w-[30px] h-[30px] border border-[rgba(0,0,0,0.09)] rounded-[7px] bg-transparent text-[#888] text-[13px] flex items-center justify-center transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">⎘</button>
                <button onClick={handleGenerate} title="Regenerate" className="flex-1 md:w-[30px] h-[30px] border border-[rgba(0,0,0,0.09)] rounded-[7px] bg-transparent text-[#888] text-[13px] flex items-center justify-center transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">↻</button>
                <button onClick={handleDownload} title="Download" className="flex-1 md:w-[30px] h-[30px] border border-[rgba(0,0,0,0.09)] rounded-[7px] bg-transparent text-[#888] text-[13px] flex items-center justify-center transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">↓</button>
                <button onClick={handleImagePrompt} title="Image Prompt" className="flex-[2] md:h-[30px] px-[11px] border border-[rgba(0,0,0,0.09)] rounded-[7px] bg-transparent text-[#888] text-[11.5px] font-semibold flex items-center justify-center gap-1 transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">🎨 Prompt</button>
              </div>
            </div>
            
            {/* Chat Area */}
            <div ref={chatRef} className="flex-1 p-7 overflow-y-auto flex flex-col gap-5 min-h-[400px]">
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 text-[#CCC] py-10 px-5">
                  <div className="w-16 h-16 bg-[#FAFAF8] border border-[rgba(0,0,0,0.07)] rounded-[18px] flex items-center justify-center text-[28px] animate-breathe">
                    ✦
                  </div>
                  <h4 className="text-[15px] font-semibold text-[#BBB]">Ready to generate</h4>
                  <p className="text-[13px] text-[#CCC] leading-[1.6] max-w-[260px]">
                    Configure your settings on the left and press <strong className="text-[#999]">Generate</strong> to create content.
                  </p>
                </div>
              ) : (
                messages.map((msg) => (
                  msg.type === 'user' ? (
                    <div key={msg.id} className="flex justify-end animate-msg-in">
                      <div>
                        <div className="max-w-full md:max-w-[72%] bg-[#F5F5F3] border border-[rgba(0,0,0,0.08)] rounded-[16px_16px_4px_16px] py-3 px-4 text-sm leading-[1.6] text-[#1a1a1a]">
                          {msg.content}
                        </div>
                        <div className="text-[11px] text-[#CCC] mt-[5px] text-right flex flex-wrap justify-end gap-1 px-1">
                          <span>{msg.platform}</span>
                          <span className="opacity-40">·</span>
                          <span>{msg.tone}</span>
                          <span className="opacity-40">·</span>
                          <span>{msg.language}</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex gap-3 items-start animate-msg-in">
                      <div className="w-8 h-8 flex-shrink-0 bg-[#1A56FF] rounded-[9px] flex items-center justify-center text-base text-white mt-0.5 shadow-[0_2px_8px_rgba(26,86,255,0.25)]">
                        ✦
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-[#1A56FF] mb-1.5 flex items-center gap-2">
                          ContentAI
                          <span className="bg-[rgba(26,86,255,0.08)] border border-[rgba(26,86,255,0.15)] rounded-full py-0.5 px-2 text-[10px] font-semibold text-[#1A56FF] tracking-wide">Gemini 1.5</span>
                        </div>
                        <div className={`bg-[#FAFAF8] border rounded-[4px_16px_16px_16px] py-4 px-[18px] text-[14.5px] leading-[1.85] text-[#1a1a1a] font-sans whitespace-pre-wrap break-words ${msg.content === '' ? 'border-[rgba(26,86,255,0.2)]' : 'border-[rgba(0,0,0,0.07)]'}`}>
                          {msg.id === currentTypingMsgId ? (
                            <>
                              {displayedText}
                              <span className="inline-block w-0.5 h-[1em] bg-[#1A56FF] ml-0.5 align-text-bottom animate-blink" />
                            </>
                          ) : msg.content}
                        </div>
                        {msg.content && (
                          <>
                            <div className="flex gap-1.5 mt-2.5 flex-wrap">
                              <span className="bg-[#F5F5F3] border border-[rgba(0,0,0,0.08)] rounded-full py-[3px] px-2.5 text-[11px] text-[#888]">{msg.words} words</span>
                              <span className="bg-[#F5F5F3] border border-[rgba(0,0,0,0.08)] rounded-full py-[3px] px-2.5 text-[11px] text-[#888]">{msg.platform}</span>
                              <span className="bg-[#F5F5F3] border border-[rgba(0,0,0,0.08)] rounded-full py-[3px] px-2.5 text-[11px] text-[#888]">{msg.tone}</span>
                              <span className="bg-[#F5F5F3] border border-[rgba(0,0,0,0.08)] rounded-full py-[3px] px-2.5 text-[11px] text-[#888]">⏱ {msg.time}s</span>
                            </div>
                            <div className="flex gap-1.5 mt-2.5 flex-wrap">
                              <button onClick={() => handleCopy(msg.content)} className="bg-transparent border border-[rgba(0,0,0,0.1)] rounded-[7px] py-[5px] px-3 font-sans text-xs font-medium text-[#666] flex items-center gap-[5px] transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">⎘ Copy</button>
                              <button onClick={handleGenerate} className="bg-transparent border border-[rgba(0,0,0,0.1)] rounded-[7px] py-[5px] px-3 font-sans text-xs font-medium text-[#666] flex items-center gap-[5px] transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">↻ Regenerate</button>
                              <button onClick={handleDownload} className="bg-transparent border border-[rgba(0,0,0,0.1)] rounded-[7px] py-[5px] px-3 font-sans text-xs font-medium text-[#666] flex items-center gap-[5px] transition-all hover:border-[rgba(26,86,255,0.3)] hover:text-[#1A56FF] hover:bg-[rgba(26,86,255,0.04)] cursor-none">↓ Download</button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function Generator() {
  return (
    <Suspense fallback={<div className="h-[680px] flex items-center justify-center text-[#CCC]">Loading Generator...</div>}>
      <GeneratorInner />
    </Suspense>
  )
}

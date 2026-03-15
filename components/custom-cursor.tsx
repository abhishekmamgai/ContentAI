'use client'

import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  
  useEffect(() => {
    let cx = 0, cy = 0, rx = 0, ry = 0
    let rafId: number
    
    const handleMouseMove = (e: MouseEvent) => {
      cx = e.clientX
      cy = e.clientY
      // Update dot immediately for real-time feel
      if (dotRef.current) {
        dotRef.current.style.left = cx + 'px'
        dotRef.current.style.top = cy + 'px'
      }
    }
    
    const loop = () => {
      // Ring follows with smooth easing (higher value = faster follow)
      rx += (cx - rx) * 0.25
      ry += (cy - ry) * 0.25
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px'
        ringRef.current.style.top = ry + 'px'
      }
      rafId = requestAnimationFrame(loop)
    }
    
    document.addEventListener('mousemove', handleMouseMove)
    loop()
    
    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .chip, .len-btn, .feat-card, .plan, input, textarea')
    const handleEnter = () => setIsHovering(true)
    const handleLeave = () => setIsHovering(false)
    
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })
    
    // Re-attach listeners when DOM changes
    const observer = new MutationObserver(() => {
      const newElements = document.querySelectorAll('button, a, .chip, .len-btn, .feat-card, .plan, input, textarea')
      newElements.forEach(el => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
        el.addEventListener('mouseenter', handleEnter)
        el.addEventListener('mouseleave', handleLeave)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
      observer.disconnect()
    }
  }, [])
  
  return (
    <>
      <div 
        ref={dotRef}
        className="fixed w-[6px] h-[6px] bg-[#1A56FF] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
        style={{ mixBlendMode: 'multiply' }}
      />
      <div 
        ref={ringRef}
        className={`cursor-ring fixed rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-all duration-[250ms] ${
          isHovering 
            ? 'w-[60px] h-[60px] bg-[rgba(26,86,255,0.06)] border-[1.5px] border-[rgba(26,86,255,0.5)]' 
            : 'w-9 h-9 border-[1.5px] border-[rgba(26,86,255,0.35)] bg-transparent'
        }`}
        style={{ mixBlendMode: 'multiply' }}
      />
    </>
  )
}

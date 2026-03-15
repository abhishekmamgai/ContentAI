'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface ToastContextType {
  toast: (message: string, icon?: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')
  const [icon, setIcon] = useState('✓')
  
  const toast = useCallback((msg: string, ico: string = '✓') => {
    setMessage(msg)
    setIcon(ico)
    setShow(true)
    setTimeout(() => setShow(false), 3200)
  }, [])
  
  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div 
        className={`fixed bottom-8 left-1/2 z-[9999] bg-[#0C0C14] rounded-xl py-[13px] px-[22px] text-[13.5px] text-white flex items-center gap-[9px] whitespace-nowrap shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-[350ms] ease-out pointer-events-none ${
          show ? 'opacity-100 -translate-x-1/2 translate-y-0' : 'opacity-0 -translate-x-1/2 translate-y-20'
        }`}
      >
        <span className="text-[15px]">{icon}</span>
        <span>{message}</span>
      </div>
    </ToastContext.Provider>
  )
}

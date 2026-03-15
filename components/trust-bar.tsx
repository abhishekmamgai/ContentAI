'use client'

const PLATFORMS = [
  '📸 Instagram',
  '💼 LinkedIn',
  '𝕏 Twitter',
  '📘 Facebook',
  '▶ YouTube',
  '💬 WhatsApp',
]

export function TrustBar() {
  return (
    <div className="py-12 px-12 flex items-center gap-5 border-t border-b border-[rgba(0,0,0,0.06)] bg-white">
      <div className="text-xs font-semibold text-[#A0A0B0] tracking-[1px] uppercase whitespace-nowrap flex-shrink-0">
        Works for
      </div>
      <div className="w-px h-5 bg-[rgba(0,0,0,0.08)] flex-shrink-0" />
      <div className="flex gap-2 flex-wrap">
        {PLATFORMS.map((platform) => (
          <div 
            key={platform}
            className="flex items-center gap-[7px] bg-[#FAFAF7] border border-[rgba(0,0,0,0.08)] rounded-lg py-[7px] px-3.5 text-[13px] font-medium text-[#6B6B7B]"
          >
            {platform}
          </div>
        ))}
      </div>
    </div>
  )
}

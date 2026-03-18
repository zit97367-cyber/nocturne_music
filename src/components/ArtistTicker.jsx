import React, { useEffect, useRef } from 'react'

export default function ArtistTicker() {
  const tickerRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ticker = tickerRef.current
    const content = contentRef.current

    if (!ticker || !content) return

    let animationId
    let position = 0

    const animate = () => {
      position -= 1

      // Reset position when content scrolls out of view
      if (Math.abs(position) > content.offsetWidth) {
        position = ticker.offsetWidth
      }

      content.style.transform = `translateX(${position}px)`
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="py-20 px-6 bg-[#080808] overflow-hidden">
      <div className="max-w-full">
        {/* Ticker container */}
        <div
          ref={tickerRef}
          className="relative h-24 flex items-center overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, #080808 0%, transparent 10%, transparent 90%, #080808 100%)',
          }}
        >
          <div
            ref={contentRef}
            className="flex whitespace-nowrap"
            style={{
              willChange: 'transform',
            }}
          >
            {/* Repeating ticker content */}
            {[...Array(3)].map((_, setIdx) => (
              <div key={setIdx} className="flex gap-16">
                <div className="space-grotesk text-7xl font-bold uppercase text-[#C9A027] tracking-tighter">
                  ✦ NEXUS ✦
                </div>
                <div className="space-grotesk text-7xl font-bold uppercase text-[#7B2FBE] tracking-tighter">
                  LUXURY ✦
                </div>
                <div className="space-grotesk text-7xl font-bold uppercase text-[#C9A027] tracking-tighter">
                  BEATS ✦
                </div>
                <div className="space-grotesk text-7xl font-bold uppercase text-[#7B2FBE] tracking-tighter">
                  PREMIUM ✦
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
import React, { useEffect, useRef, useState } from 'react'
import ParticleField from './ParticleField'
import Waveform from './Waveform'

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const primaryBtnRef = useRef(null)
  const secondaryBtnRef = useRef(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      const buttons = [primaryBtnRef.current, secondaryBtnRef.current]
      buttons.forEach((btn) => {
        if (!btn) return

        const rect = btn.getBoundingClientRect()
        const btnCenterX = rect.left + rect.width / 2
        const btnCenterY = rect.top + rect.height / 2

        const angle = Math.atan2(e.clientY - btnCenterY, e.clientX - btnCenterX)
        const distance = Math.sqrt(
          Math.pow(e.clientX - btnCenterX, 2) + Math.pow(e.clientY - btnCenterY, 2)
        )

        const maxDistance = 200
        if (distance < maxDistance) {
          const force = (1 - distance / maxDistance) * 20
          const tx = Math.cos(angle) * force
          const ty = Math.sin(angle) * force

          btn.style.setProperty('--tx', `${tx}px`)
          btn.style.setProperty('--ty', `${ty}px`)
        } else {
          btn.style.setProperty('--tx', '0px')
          btn.style.setProperty('--ty', '0px')
        }
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative w-full h-screen bg-[#080808] overflow-hidden flex items-center justify-center">
      {/* Particle field background */}
      <ParticleField />

      {/* Waveform visualizer */}
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none">
        <Waveform height={128} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        {/* Artist name with glow */}
        <h1
          className={`space-grotesk text-[96px] font-bold uppercase leading-none mb-8 transition-all duration-1000 ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-12'
          }`}
          style={{
            color: '#F5F5F5',
            textShadow: isLoaded
              ? '0 0 20px rgba(201, 160, 39, 0.6), 0 0 40px rgba(201, 160, 39, 0.3)'
              : 'none',
          }}
        >
          NEXUS
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg font-light tracking-widest text-[#C9A027] mb-12 transition-all duration-1000 delay-200 ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-12'
          }`}
        >
          PREMIUM HIP-HOP EXPERIENCE
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex gap-6 justify-center transition-all duration-1000 delay-400 ${
            isLoaded
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-12'
          }`}
        >
          <button
            ref={primaryBtnRef}
            className="cta-button group"
            style={{ animation: isLoaded ? 'none' : 'fadeInUp 0.8s ease-out 0.4s both' }}
          >
            <span className="relative z-10">Play Latest</span>
          </button>

          <button
            ref={secondaryBtnRef}
            className="cta-button secondary group"
            style={{ animation: isLoaded ? 'none' : 'fadeInUp 0.8s ease-out 0.5s both' }}
          >
            <span className="relative z-10">About</span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-[#C9A027]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Glow orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-[#7B2FBE] rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#C9A027] rounded-full mix-blend-screen filter blur-3xl opacity-5 animate-pulse" />
    </div>
  )
}
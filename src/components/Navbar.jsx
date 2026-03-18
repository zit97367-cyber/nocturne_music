import React, { useEffect, useState } from 'react'

export default function Navbar({ scrollY }) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setIsScrolled(scrollY > 50)
  }, [scrollY])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'frosted-glass border-b border-[#2a2a2a]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="space-grotesk text-2xl font-bold tracking-tighter">
          <span className="text-[#C9A027]">NEXUS</span>
        </div>

        <div className="hidden md:flex gap-8 items-center">
          <a href="#discography" className="text-sm font-medium hover:text-[#C9A027] transition-colors">
            Discography
          </a>
          <a href="#beats" className="text-sm font-medium hover:text-[#C9A027] transition-colors">
            Beats
          </a>
          <a href="#shows" className="text-sm font-medium hover:text-[#C9A027] transition-colors">
            Shows
          </a>
          <a href="#booking" className="text-sm font-medium hover:text-[#C9A027] transition-colors">
            Booking
          </a>
        </div>

        <div className="flex gap-4">
          <button className="cta-button text-xs px-6 py-2">
            Listen
          </button>
        </div>
      </div>
    </nav>
  )
}
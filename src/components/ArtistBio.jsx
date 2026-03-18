import React, { useEffect, useRef, useState } from 'react'

export default function ArtistBio() {
  const [stats, setStats] = useState({
    streams: 0,
    collaborations: 0,
    awards: 0,
  })
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const finalStats = {
      streams: 45000000,
      collaborations: 28,
      awards: 12,
    }

    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      setStats({
        streams: Math.floor(finalStats.streams * progress),
        collaborations: Math.floor(finalStats.collaborations * progress),
        awards: Math.floor(finalStats.awards * progress),
      })

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [isVisible])

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="space-grotesk text-5xl font-bold uppercase mb-4">
            The Artist
          </h2>
          <div className="w-16 h-1 bg-[#C9A027]" />
        </div>

        {/* Bio section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image section with grayscale */}
          <div
            className="relative rounded-lg overflow-hidden h-96 group"
            style={{ animation: 'fadeInUp 0.8s ease-out' }}
          >
            {/* Grayscale photo placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-center justify-center">
              <div className="text-center">
                <svg className="w-32 h-32 text-[#C9A027] mx-auto opacity-30" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>

              {/* Frosted overlay */}
              <div className="absolute inset-0 dark-surface opacity-40 group-hover:opacity-20 transition-all duration-300" />
            </div>
          </div>

          {/* Text content */}
          <div style={{ animation: 'fadeInUp 0.8s ease-out 0.1s both' }}>
            <h3 className="space-grotesk text-3xl font-bold mb-6">
              Visionary Sound Design
            </h3>

            <p className="text-lg leading-relaxed mb-8 text-[#F5F5F5]">
              NEXUS represents the intersection of premium production and luxury experience. Each track is meticulously crafted to define the next era of hip-hop, blending classical instrumentation with cutting-edge digital production.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="dark-surface rounded-lg p-6 text-center">
                <div className="stat-number">
                  {(stats.streams / 1000000).toFixed(1)}M
                </div>
                <p className="text-xs font-light text-[#F5F5F5] mt-2 uppercase tracking-wider">Streams</p>
              </div>

              <div className="dark-surface rounded-lg p-6 text-center">
                <div className="stat-number">
                  {stats.collaborations}
                </div>
                <p className="text-xs font-light text-[#F5F5F5] mt-2 uppercase tracking-wider">Collabs</p>
              </div>

              <div className="dark-surface rounded-lg p-6 text-center">
                <div className="stat-number">
                  {stats.awards}
                </div>
                <p className="text-xs font-light text-[#F5F5F5] mt-2 uppercase tracking-wider">Awards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
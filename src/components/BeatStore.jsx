import React, { useState } from 'react'
import Waveform from './Waveform'

export default function BeatStore() {
  const beats = [
    { id: 1, title: 'Midnight Flow', producer: 'NEXUS', bpm: 95, key: 'A minor' },
    { id: 2, title: 'Digital Dreams', producer: 'NEXUS', bpm: 88, key: 'C# minor' },
    { id: 3, title: 'Luxury Vibes', producer: 'NEXUS', bpm: 92, key: 'D minor' },
    { id: 4, title: 'Platinum Edge', producer: 'NEXUS', bpm: 97, key: 'F# minor' },
    { id: 5, title: 'Gold Standard', producer: 'NEXUS', bpm: 85, key: 'B minor' },
    { id: 6, title: 'Crown Jewel', producer: 'NEXUS', bpm: 90, key: 'G minor' },
  ]

  const [playingId, setPlayingId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)

  const togglePlay = (id) => {
    setPlayingId(playingId === id ? null : id)
  }

  return (
    <section id="beats" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="space-grotesk text-5xl font-bold uppercase mb-4">
            Beat Store
          </h2>
          <div className="w-16 h-1 bg-[#7B2FBE]" />
        </div>

        {/* Beat list */}
        <div className="space-y-4">
          {beats.map((beat, index) => (
            <div
              key={beat.id}
              className="dark-surface rounded-lg overflow-hidden transition-all duration-300 group"
              onMouseEnter={() => setHoveredId(beat.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fadeInUp 0.8s ease-out ${0.05 * index}s both`,
                boxShadow:
                  hoveredId === beat.id
                    ? '0 0 30px rgba(123, 47, 190, 0.3)'
                    : '0 0 15px rgba(201, 160, 39, 0.1)',
              }}
            >
              {/* Beat row */}
              <div className="flex items-center gap-6 p-6">
                {/* Play button */}
                <button
                  onClick={() => togglePlay(beat.id)}
                  className="relative w-12 h-12 flex-shrink-0 rounded-full border-2 border-[#C9A027] flex items-center justify-center hover:bg-[#C9A027] transition-all duration-300 group/btn"
                >
                  <span className="relative z-10">
                    {playingId === beat.id ? (
                      <div className="flex gap-1">
                        <div className="w-0.5 h-3 bg-[#080808] group-hover/btn:bg-[#F5F5F5]" />
                        <div className="w-0.5 h-2 bg-[#080808] group-hover/btn:bg-[#F5F5F5]" />
                      </div>
                    ) : (
                      <svg className="w-5 h-5 text-[#C9A027] group-hover/btn:text-[#F5F5F5] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    )}
                  </span>
                </button>

                {/* Beat info */}
                <div className="flex-1">
                  <h3 className="space-grotesk text-lg font-bold mb-2">
                    {beat.title}
                  </h3>
                  <p className="text-sm text-[#C9A027] mb-3">
                    {beat.bpm} BPM • {beat.key}
                  </p>

                  {/* Live waveform on play */}
                  {playingId === beat.id && (
                    <div className="h-12 mb-2">
                      <Waveform isPlaying={true} height={48} />
                    </div>
                  )}
                </div>

                {/* Price and CTA */}
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#C9A027] mb-2">$29</p>
                  <button className="cta-button text-xs px-4 py-2">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
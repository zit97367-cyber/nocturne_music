import React, { useState } from 'react'

export default function Discography() {
  const albums = [
    {
      id: 1,
      title: 'Midnight Crown',
      artist: 'NEXUS',
      year: 2024,
      tracks: 14,
    },
    {
      id: 2,
      title: 'Digital Throne',
      artist: 'NEXUS',
      year: 2023,
      tracks: 12,
    },
    {
      id: 3,
      title: 'Luxury Hz',
      artist: 'NEXUS',
      year: 2023,
      tracks: 10,
    },
    {
      id: 4,
      title: 'Golden Echo',
      artist: 'NEXUS',
      year: 2022,
      tracks: 15,
    },
  ]

  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="discography" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="space-grotesk text-5xl font-bold uppercase mb-4">
            Discography
          </h2>
          <div className="w-16 h-1 bg-[#C9A027]" />
        </div>

        {/* Album grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {albums.map((album, index) => (
            <div
              key={album.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(album.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fadeInUp 0.8s ease-out ${0.1 * index}s both`,
              }}
            >
              <div
                className="relative dark-surface rounded-lg overflow-hidden transition-all duration-300 h-64"
                style={{
                  transform: hoveredId === album.id ? 'translateY(-8px)' : 'translateY(0)',
                  boxShadow:
                    hoveredId === album.id
                      ? '0 0 40px rgba(201, 160, 39, 0.4), 0 0 80px rgba(201, 160, 39, 0.2)'
                      : '0 0 20px rgba(201, 160, 39, 0.2)',
                }}
              >
                {/* Album cover placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] flex items-end justify-start p-6">
                  {/* Gradient bars */}
                  <div className="absolute inset-0 opacity-20">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          'linear-gradient(45deg, #C9A027 25%, transparent 25%, transparent 75%, #C9A027 75%, #C9A027), linear-gradient(45deg, #C9A027 25%, transparent 25%, transparent 75%, #C9A027 75%, #C9A027)',
                        backgroundSize: '40px 40px',
                        backgroundPosition: '0 0, 20px 20px',
                      }}
                    />
                  </div>

                  {/* Info */}
                  <div className="relative z-10 text-white w-full">
                    <p className="text-xs font-light text-[#C9A027] mb-1">
                      {album.year} • {album.tracks} Tracks
                    </p>
                    <h3 className="space-grotesk text-lg font-bold leading-tight mb-2">
                      {album.title}
                    </h3>
                    <p className="text-sm font-light">{album.artist}</p>
                  </div>
                </div>

                {/* Hover overlay */}
                {hoveredId === album.id && (
                  <div className="absolute inset-0 bg-gradient-to-t from-[#7B2FBE] to-transparent opacity-20 pointer-events-none" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
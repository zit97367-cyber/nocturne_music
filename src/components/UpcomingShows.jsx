import React, { useState } from 'react'

export default function UpcomingShows() {
  const shows = [
    {
      id: 1,
      date: 'April 15',
      day: 'Saturday',
      venue: 'The Fillmore',
      city: 'San Francisco, CA',
      time: '9:00 PM',
    },
    {
      id: 2,
      date: 'April 22',
      day: 'Saturday',
      venue: 'Madison Square Garden',
      city: 'New York, NY',
      time: '8:30 PM',
    },
    {
      id: 3,
      date: 'May 5',
      day: 'Friday',
      venue: 'The Fonda Theatre',
      city: 'Los Angeles, CA',
      time: '9:00 PM',
    },
    {
      id: 4,
      date: 'May 18',
      day: 'Thursday',
      venue: 'United Center',
      city: 'Chicago, IL',
      time: '8:00 PM',
    },
  ]

  const [hoveredId, setHoveredId] = useState(null)

  return (
    <section id="shows" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="space-grotesk text-5xl font-bold uppercase mb-4">
            Upcoming Shows
          </h2>
          <div className="w-16 h-1 bg-[#7B2FBE]" />
        </div>

        {/* Shows grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {shows.map((show, index) => (
            <div
              key={show.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(show.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `fadeInUp 0.8s ease-out ${0.1 * index}s both`,
              }}
            >
              <div
                className="dark-surface rounded-lg p-8 transition-all duration-300"
                style={{
                  transform: hoveredId === show.id ? 'translateX(8px)' : 'translateX(0)',
                  boxShadow:
                    hoveredId === show.id
                      ? '0 0 40px rgba(201, 160, 39, 0.3), inset 0 0 40px rgba(201, 160, 39, 0.05)'
                      : '0 0 20px rgba(201, 160, 39, 0.1)',
                }}
              >
                {/* Date badge */}
                <div className="mb-6">
                  <div className="inline-block px-4 py-2 bg-gradient-to-r from-[#C9A027] to-[#7B2FBE] rounded-lg">
                    <span className="space-grotesk font-bold text-sm text-[#080808]">
                      {show.date} • {show.day}
                    </span>
                  </div>
                </div>

                {/* Venue info */}
                <h3 className="space-grotesk text-2xl font-bold mb-2">
                  {show.venue}
                </h3>
                <p className="text-[#C9A027] font-light mb-4">
                  {show.city} • {show.time}
                </p>

                {/* CTA button */}
                <button className="cta-button w-full mt-6">
                  Get Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
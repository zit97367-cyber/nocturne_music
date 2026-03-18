import React, { useState } from 'react'

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: '',
    date: '',
    venue: '',
    budget: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        eventType: '',
        date: '',
        venue: '',
        budget: '',
        message: '',
      })
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <section id="booking" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="space-grotesk text-5xl font-bold uppercase mb-4">
            Booking Inquiry
          </h2>
          <div className="w-16 h-1 bg-[#C9A027]" />
          <p className="text-[#F5F5F5] mt-4">
            For premium event bookings and collaborations
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.05s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full transition-all duration-300"
              />
            </div>

            {/* Event Type */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.1s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Event Type
              </label>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
                className="w-full transition-all duration-300"
              >
                <option value="">Select event type</option>
                <option value="festival">Festival</option>
                <option value="concert">Concert</option>
                <option value="private">Private Event</option>
                <option value="collaboration">Collaboration</option>
              </select>
            </div>

            {/* Date */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.15s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Event Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full transition-all duration-300"
              />
            </div>

            {/* Venue */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Venue/Location
              </label>
              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                required
                placeholder="City, Venue name"
                className="w-full transition-all duration-300"
              />
            </div>

            {/* Budget */}
            <div style={{ animation: 'fadeInUp 0.8s ease-out 0.25s both' }}>
              <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
                Budget Range
              </label>
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                required
                className="w-full transition-all duration-300"
              >
                <option value="">Select budget</option>
                <option value="50k">$50K - $100K</option>
                <option value="100k">$100K - $250K</option>
                <option value="250k">$250K - $500K</option>
                <option value="500k">$500K+</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}>
            <label className="block text-sm font-light text-[#F5F5F5] mb-2 uppercase tracking-wide">
              Additional Details
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your event or collaboration..."
              rows="5"
              className="w-full transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit button */}
          <div style={{ animation: 'fadeInUp 0.8s ease-out 0.35s both' }}>
            <button
              type="submit"
              disabled={isSubmitted}
              className="cta-button w-full"
            >
              {isSubmitted ? 'Message Sent ✓' : 'Send Inquiry'}
            </button>
          </div>

          {/* Success message */}
          {isSubmitted && (
            <div
              className="bg-[#C9A027] bg-opacity-10 border border-[#C9A027] rounded-lg p-4 text-center"
              style={{ animation: 'fadeInUp 0.4s ease-out' }}
            >
              <p className="text-[#C9A027] font-light">
                ✓ Thank you! We'll be in touch within 24 hours.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
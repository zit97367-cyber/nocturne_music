import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Discography from './components/Discography'
import BeatStore from './components/BeatStore'
import ArtistBio from './components/ArtistBio'
import UpcomingShows from './components/UpcomingShows'
import ArtistTicker from './components/ArtistTicker'
import BookingForm from './components/BookingForm'
import ScrollReveal from './components/ScrollReveal'

export default function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-[#080808] text-[#F5F5F5] overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      <Hero />
      <ScrollReveal>
        <Discography />
      </ScrollReveal>
      <ScrollReveal>
        <BeatStore />
      </ScrollReveal>
      <ScrollReveal>
        <ArtistBio />
      </ScrollReveal>
      <ScrollReveal>
        <UpcomingShows />
      </ScrollReveal>
      <ArtistTicker />
      <ScrollReveal>
        <BookingForm />
      </ScrollReveal>
    </div>
  )
}
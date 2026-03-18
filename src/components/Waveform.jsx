import React, { useEffect, useRef, useState } from 'react'

export default function Waveform({ isPlaying = false, height = 80 }) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const barsRef = useRef([])
  const timeRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const barCount = 120
    const barWidth = canvas.width / barCount

    // Initialize bars
    if (barsRef.current.length === 0) {
      for (let i = 0; i < barCount; i++) {
        barsRef.current.push({
          height: Math.random() * 0.6 + 0.2,
          targetHeight: Math.random() * 0.6 + 0.2,
        })
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      timeRef.current += isPlaying ? 0.05 : 0.02

      barsRef.current.forEach((bar, i) => {
        // Create wave motion
        const wave = Math.sin(i * 0.1 + timeRef.current) * 0.4 + 0.5
        bar.targetHeight = wave

        // Smooth interpolation
        bar.height += (bar.targetHeight - bar.height) * 0.1

        const barHeight = bar.height * canvas.height
        const y = (canvas.height - barHeight) / 2

        // Gradient for each bar
        const gradient = ctx.createLinearGradient(0, canvas.height / 2 - barHeight / 2, 0, canvas.height / 2 + barHeight / 2)
        gradient.addColorStop(0, '#C9A027')
        gradient.addColorStop(0.5, '#E8B84C')
        gradient.addColorStop(1, '#C9A027')

        ctx.fillStyle = gradient
        ctx.fillRect(i * barWidth + 2, y, barWidth - 4, barHeight)

        // Glow effect
        ctx.fillStyle = `rgba(201, 160, 39, ${0.2 * bar.height})`
        ctx.fillRect(i * barWidth + 2, y - 5, barWidth - 4, barHeight + 10)
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying])

  return (
    <canvas
      ref={canvasRef}
      width={typeof window !== 'undefined' ? window.innerWidth : 1200}
      height={height}
      className="w-full"
    />
  )
}
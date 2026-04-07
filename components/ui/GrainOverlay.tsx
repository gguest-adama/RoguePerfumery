import React from 'react'

interface GrainOverlayProps {
  opacity?: number
  className?: string
}

export function GrainOverlay({ opacity = 0.04, className = '' }: GrainOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] ${className}`}
      style={{
        backgroundImage: "url('/images/grain.png')",
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
        opacity,
      }}
    />
  )
}

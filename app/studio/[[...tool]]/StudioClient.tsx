'use client'

import { useEffect, useState } from 'react'
import type { Config } from 'sanity'

export function StudioClient() {
  const [Studio, setStudio] = useState<React.ComponentType<{ config: Config }> | null>(null)
  const [config, setConfig] = useState<Config | null>(null)

  useEffect(() => {
    Promise.all([
      import('next-sanity/studio').then((m) => m.NextStudio),
      import('@/sanity/sanity.config').then((m) => m.default),
    ]).then(([StudioComponent, cfg]) => {
      setStudio(() => StudioComponent)
      setConfig(cfg)
    })
  }, [])

  if (!Studio || !config) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: '#0d0b09',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#7a6f62',
          fontFamily: 'sans-serif',
          fontSize: '12px',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        Loading Studio…
      </div>
    )
  }

  return (
    <div style={{ position: 'fixed', inset: 0 }}>
      <Studio config={config} />
    </div>
  )
}

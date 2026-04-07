'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollFadeProps {
  children: React.ReactNode
  as?: keyof React.JSX.IntrinsicElements
  y?: number
  x?: number
  delay?: number
  duration?: number
  once?: boolean
  start?: string
  className?: string
}

export function ScrollFade({
  children,
  as: Tag = 'div',
  y = 40,
  x = 0,
  delay = 0,
  duration = 0.9,
  once = true,
  start = 'top 85%',
  className = '',
}: ScrollFadeProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, delay })
      return
    }

    gsap.set(el, { opacity: 0, y, x })

    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      x: 0,
      duration,
      delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        once,
      },
    })

    return () => {
      tween.kill()
    }
  }, [y, x, delay, duration, once, start])

  return (
    // @ts-expect-error — dynamic tag
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

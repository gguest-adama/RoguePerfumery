'use client'

import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

type SplitMode = 'chars' | 'words' | 'lines'

interface SplitRevealProps {
  children: React.ReactNode
  as?: keyof React.JSX.IntrinsicElements
  mode?: SplitMode
  stagger?: number
  delay?: number
  duration?: number
  y?: number
  className?: string
  trigger?: 'scroll' | 'immediate'
}

export function SplitReveal({
  children,
  as: Tag = 'div',
  mode = 'lines',
  stagger = 0.04,
  delay = 0,
  duration = 1.0,
  y = 60,
  className = '',
  trigger = 'scroll',
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1 })
      return
    }

    const split = new SplitText(el, {
      type: mode === 'chars' ? 'chars,words,lines' : mode === 'words' ? 'words,lines' : 'lines',
    })

    const targets = mode === 'chars' ? split.chars : mode === 'words' ? split.words : split.lines

    gsap.set(targets, { opacity: 0, y })

    const anim = gsap.to(targets, {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
      ...(trigger === 'scroll' && {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }),
    })

    return () => {
      anim.kill()
      split.revert()
    }
  }, [mode, stagger, delay, duration, y, trigger])

  return (
    // @ts-expect-error — dynamic tag
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

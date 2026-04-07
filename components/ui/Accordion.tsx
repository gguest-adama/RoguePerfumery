'use client'

import React, { useState, useRef, useEffect } from 'react'

interface AccordionItem {
  id: string
  title: string
  content: React.ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  defaultOpen?: string
  className?: string
}

export function Accordion({ items, defaultOpen, className = '' }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen ?? null)

  return (
    <div className={`border-t border-[var(--color-border)] ${className}`}>
      {items.map((item) => (
        <AccordionPanel
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  )
}

function AccordionPanel({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItem
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!contentRef.current) return
    contentRef.current.style.maxHeight = isOpen
      ? `${contentRef.current.scrollHeight}px`
      : '0px'
  }, [isOpen])

  return (
    <div className="border-b border-[var(--color-border)]">
      <button
        onClick={onToggle}
        className="
          w-full flex items-center justify-between
          py-4 text-left
          text-xs uppercase tracking-[0.18em] font-medium
          text-[var(--color-muted)] hover:text-[var(--color-text)]
          transition-colors duration-200
          cursor-pointer
        "
        aria-expanded={isOpen}
      >
        <span>{item.title}</span>
        <span
          className="transition-transform duration-300 text-[var(--color-gold)]"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
          aria-hidden="true"
        >
          +
        </span>
      </button>
      <div
        ref={contentRef}
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
        style={{ maxHeight: 0 }}
      >
        <div className="pb-5 text-[var(--color-muted)] text-sm leading-relaxed">
          {item.content}
        </div>
      </div>
    </div>
  )
}

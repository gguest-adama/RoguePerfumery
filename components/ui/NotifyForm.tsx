'use client'

import React, { useState } from 'react'

interface NotifyFormProps {
  label?: string
  buttonText?: string
}

export function NotifyForm({ label = 'Notify me on release', buttonText = 'Notify' }: NotifyFormProps) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="text-xs text-[var(--color-gold)] tracking-[0.15em] py-3">
        We'll notify you when this launches.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-0 max-w-sm">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={label}
        className="
          flex-1 bg-transparent border border-[var(--color-border)] px-4 py-3
          text-xs text-[var(--color-text)] placeholder:text-[var(--color-muted)]/50
          outline-none hover:border-[var(--color-gold)]/40 transition-colors
        "
        aria-label={label}
        required
      />
      <button
        type="submit"
        className="
          px-5 py-3 bg-[var(--color-gold)] text-[var(--color-bg)]
          text-[10px] uppercase tracking-[0.18em] font-medium
          hover:bg-[var(--color-gold-light)] transition-colors cursor-pointer
        "
      >
        {buttonText}
      </button>
    </form>
  )
}

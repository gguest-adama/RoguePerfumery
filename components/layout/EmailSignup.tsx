'use client'

import React, { useState } from 'react'

export function EmailSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  if (submitted) {
    return (
      <p className="text-xs text-[var(--color-gold)] tracking-[0.15em] py-3">
        Thank you. We'll be in touch.
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex border border-[var(--color-border)] hover:border-[var(--color-gold)]/40 transition-colors"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="
          flex-1 bg-transparent px-4 py-3
          text-xs text-[var(--color-text)]
          placeholder:text-[var(--color-muted)]/50
          outline-none
        "
        aria-label="Email address for updates"
        required
      />
      <button
        type="submit"
        className="
          px-5 py-3 text-[10px] uppercase tracking-[0.18em]
          text-[var(--color-gold)] hover:text-[var(--color-bg)]
          hover:bg-[var(--color-gold)]
          transition-all duration-300
          border-l border-[var(--color-border)]
          cursor-pointer
        "
      >
        Join
      </button>
    </form>
  )
}

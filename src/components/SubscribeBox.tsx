'use client'

import { useEffect, useState } from 'react'

export default function SubscribeBox() {
  const [origin, setOrigin] = useState('')
  const [copied, setCopied] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const httpUrl = `${origin}/api/calendar.ics`
  const webcalUrl = origin.replace(/^https?:/, 'webcal:') + '/api/calendar.ics'
  const gcalUrl = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcalUrl)}`

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(label)
      setTimeout(() => setCopied(''), 2500)
    } catch {
      /* noop */
    }
  }

  return (
    <div
      style={{
        background: 'white',
        border: '1px solid rgba(201,149,106,0.25)',
        borderRadius: 12,
        padding: '1.5rem',
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.4rem',
          fontWeight: 700,
          color: 'var(--color-text)',
          marginBottom: '0.5rem',
        }}
      >
        Kalender abonnieren
      </h3>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
        Alle Termine automatisch in deinem Kalender – neue Veranstaltungen erscheinen
        ohne weiteres Zutun.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <a href={webcalUrl} className="cal-pill-btn" style={{ background: 'var(--color-primary)', color: 'white', textDecoration: 'none' }}>
          In Kalender-App abonnieren
        </a>
        <a href={gcalUrl} target="_blank" rel="noopener noreferrer" className="cal-pill-btn" style={{ textDecoration: 'none' }}>
          Google Kalender
        </a>
        <a href={httpUrl} className="cal-pill-btn" style={{ textDecoration: 'none' }}>
          .ics herunterladen
        </a>
        <button onClick={() => copy(httpUrl, 'Abo-Link kopiert.')} className="cal-pill-btn">
          Abo-Link kopieren
        </button>
      </div>
      {copied && (
        <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--color-secondary)' }}>
          {copied}
        </div>
      )}
    </div>
  )
}

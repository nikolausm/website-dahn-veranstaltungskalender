'use client'

import { useEffect, useState } from 'react'

export default function LoginForm({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch('/api/auth/setup')
      .then((r) => r.json())
      .then((d) => setNeedsSetup(!!d.needsSetup))
      .catch(() => setNeedsSetup(false))
  }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const endpoint = needsSetup ? '/api/auth/setup' : '/api/auth/login'
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(needsSetup ? { email, password, name } : { email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Anmeldung fehlgeschlagen.')
        return
      }
      onAuthenticated()
    } catch {
      setError('Netzwerkfehler. Bitte erneut versuchen.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '2rem auto' }}>
      <div
        style={{
          background: 'white',
          border: '1px solid rgba(201,149,106,0.25)',
          borderRadius: 14,
          padding: '2rem',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.8rem',
            fontWeight: 700,
            color: 'var(--color-text)',
            marginBottom: '0.5rem',
          }}
        >
          {needsSetup ? 'Admin-Konto einrichten' : 'Admin-Anmeldung'}
        </h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {needsSetup
            ? 'Es existiert noch kein Konto. Lege jetzt den ersten Administrator an.'
            : 'Bitte melde dich an, um Veranstaltungen zu verwalten.'}
        </p>

        <form onSubmit={submit}>
          {needsSetup && (
            <div style={{ marginBottom: '1rem' }}>
              <label className="cal-label" htmlFor="name">
                Name (optional)
              </label>
              <input
                id="name"
                className="cal-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}
          <div style={{ marginBottom: '1rem' }}>
            <label className="cal-label" htmlFor="email">
              E-Mail
            </label>
            <input
              id="email"
              type="email"
              required
              className="cal-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="cal-label" htmlFor="password">
              Passwort
            </label>
            <input
              id="password"
              type="password"
              required
              className="cal-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={needsSetup ? 'new-password' : 'current-password'}
            />
          </div>

          {error && (
            <div style={{ color: '#d9261c', fontSize: '0.9rem', marginBottom: '1rem' }}>{error}</div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn-primary"
            style={{ width: '100%', opacity: busy ? 0.6 : 1 }}
          >
            {busy ? 'Bitte warten …' : needsSetup ? 'Konto erstellen' : 'Anmelden'}
          </button>
        </form>
      </div>
    </div>
  )
}

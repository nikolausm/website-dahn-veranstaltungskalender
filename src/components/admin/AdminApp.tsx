'use client'

import { useEffect, useState } from 'react'
import LoginForm from './LoginForm'
import EventManager from './EventManager'

interface SessionUser {
  id: number
  email: string
  name: string | null
  role: string
}

export default function AdminApp() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  async function refresh() {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/me')
      const data = await res.json()
      setUser(data.user || null)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
  }

  if (loading) {
    return <div style={{ color: 'var(--color-text-muted)' }}>Lade …</div>
  }

  if (!user) {
    return <LoginForm onAuthenticated={refresh} />
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--color-text)',
            }}
          >
            Veranstaltungen verwalten
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            Angemeldet als {user.name || user.email}
          </p>
        </div>
        <button onClick={logout} className="cal-pill-btn">
          Abmelden
        </button>
      </div>
      <EventManager />
    </div>
  )
}

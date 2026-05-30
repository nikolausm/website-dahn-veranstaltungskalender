'use client'

import { useEffect, useMemo, useState } from 'react'
import { ClientEvent, formatDateRange, formatTime } from '@/lib/event-format'
import { ORGANIZERS, getOrganizer } from '@/lib/organizers'

const EMPTY: FormState = {
  title: '',
  organizer: '',
  description: '',
  location: '',
  start_date: '',
  end_date: '',
  start_time: '',
  end_time: '',
  all_day: true,
  url: '',
}

interface FormState {
  title: string
  organizer: string
  description: string
  location: string
  start_date: string
  end_date: string
  start_time: string
  end_time: string
  all_day: boolean
  url: string
}

function toForm(ev: ClientEvent): FormState {
  return {
    title: ev.title,
    organizer: ev.organizer || '',
    description: ev.description || '',
    location: ev.location || '',
    start_date: ev.start_date,
    end_date: ev.end_date || '',
    start_time: ev.start_time || '',
    end_time: ev.end_time || '',
    all_day: ev.all_day === 1,
    url: ev.url || '',
  }
}

export default function EventManager() {
  const [events, setEvents] = useState<ClientEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [filter, setFilter] = useState('')

  const year = new Date().getFullYear()

  async function load() {
    setLoading(true)
    try {
      const res = await fetch(`/api/events?from=${year - 1}-01-01&to=${year + 2}-12-31`)
      const data = await res.json()
      setEvents(data.events || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return events
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.organizer || '').toLowerCase().includes(q) ||
        (e.location || '').toLowerCase().includes(q)
    )
  }, [events, filter])

  function openNew() {
    setForm(EMPTY)
    setEditingId(null)
    setError('')
    setShowForm(true)
  }

  function openEdit(ev: ClientEvent) {
    setForm(toForm(ev))
    setEditingId(ev.id)
    setError('')
    setShowForm(true)
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setBusy(true)
    const payload = {
      ...form,
      organizer: form.organizer || null,
      description: form.description || null,
      location: form.location || null,
      end_date: form.end_date || null,
      start_time: form.all_day ? null : form.start_time || null,
      end_time: form.all_day ? null : form.end_time || null,
      url: form.url || null,
    }
    try {
      const res = await fetch(editingId ? `/api/events/${editingId}` : '/api/events', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Speichern fehlgeschlagen.')
        return
      }
      setShowForm(false)
      await load()
    } catch {
      setError('Netzwerkfehler.')
    } finally {
      setBusy(false)
    }
  }

  async function remove(ev: ClientEvent) {
    if (!confirm(`Veranstaltung „${ev.title}" wirklich löschen?`)) return
    const res = await fetch(`/api/events/${ev.id}`, { method: 'DELETE' })
    if (res.ok) await load()
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '1.25rem',
        }}
      >
        <button onClick={openNew} className="btn-primary">
          + Neue Veranstaltung
        </button>
        <input
          className="cal-input"
          placeholder="Suchen …"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ maxWidth: 280 }}
        />
      </div>

      {loading ? (
        <div style={{ color: 'var(--color-text-muted)' }}>Lade …</div>
      ) : filtered.length === 0 ? (
        <div style={{ color: 'var(--color-text-muted)' }}>Keine Veranstaltungen gefunden.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.map((ev) => (
            <div
              key={ev.id}
              className="cal-list-item"
              style={{ cursor: 'default', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    background: getOrganizer(ev.organizer).color,
                  }}
                />
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--color-text)' }}>{ev.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    {formatDateRange(ev)} · {formatTime(ev)}
                    {ev.organizer ? ` · ${ev.organizer}` : ''}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => openEdit(ev)} className="cal-pill-btn">
                  Bearbeiten
                </button>
                <button
                  onClick={() => remove(ev)}
                  className="cal-pill-btn"
                  style={{ color: '#d9261c', borderColor: 'rgba(217,38,28,0.4)' }}
                >
                  Löschen
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div
          onClick={() => setShowForm(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(42,31,26,0.55)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            zIndex: 1001,
            padding: '2rem 1rem',
            overflowY: 'auto',
          }}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={save}
            style={{
              background: 'white',
              borderRadius: 14,
              maxWidth: 560,
              width: '100%',
              padding: '2rem',
              boxShadow: '0 12px 48px rgba(0,0,0,0.25)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--color-text)',
                marginBottom: '1.25rem',
              }}
            >
              {editingId ? 'Veranstaltung bearbeiten' : 'Neue Veranstaltung'}
            </h2>

            <div style={{ marginBottom: '1rem' }}>
              <label className="cal-label">Titel *</label>
              <input
                className="cal-input"
                required
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label className="cal-label">Veranstalter</label>
              <select
                className="cal-input"
                value={form.organizer}
                onChange={(e) => update('organizer', e.target.value)}
              >
                <option value="">– keiner / sonstige –</option>
                {ORGANIZERS.filter((o) => o.abbr !== 'SONST').map((o) => (
                  <option key={o.abbr} value={o.abbr}>
                    {o.abbr} – {o.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div style={{ flex: 1, minWidth: 140 }}>
                <label className="cal-label">Startdatum *</label>
                <input
                  type="date"
                  className="cal-input"
                  required
                  value={form.start_date}
                  onChange={(e) => update('start_date', e.target.value)}
                />
              </div>
              <div style={{ flex: 1, minWidth: 140 }}>
                <label className="cal-label">Enddatum (optional)</label>
                <input
                  type="date"
                  className="cal-input"
                  value={form.end_date}
                  onChange={(e) => update('end_date', e.target.value)}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.all_day}
                  onChange={(e) => update('all_day', e.target.checked)}
                />
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}>
                  Ganztägig
                </span>
              </label>
            </div>

            {!form.all_day && (
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <div style={{ flex: 1, minWidth: 120 }}>
                  <label className="cal-label">Startzeit</label>
                  <input
                    type="time"
                    className="cal-input"
                    value={form.start_time}
                    onChange={(e) => update('start_time', e.target.value)}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 120 }}>
                  <label className="cal-label">Endzeit</label>
                  <input
                    type="time"
                    className="cal-input"
                    value={form.end_time}
                    onChange={(e) => update('end_time', e.target.value)}
                  />
                </div>
              </div>
            )}

            <div style={{ marginBottom: '1rem' }}>
              <label className="cal-label">Ort</label>
              <input
                className="cal-input"
                value={form.location}
                onChange={(e) => update('location', e.target.value)}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label className="cal-label">Beschreibung</label>
              <textarea
                className="cal-input"
                rows={3}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label className="cal-label">Link (optional)</label>
              <input
                className="cal-input"
                type="url"
                placeholder="https://…"
                value={form.url}
                onChange={(e) => update('url', e.target.value)}
              />
            </div>

            {error && (
              <div style={{ color: '#d9261c', fontSize: '0.9rem', marginBottom: '1rem' }}>{error}</div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button type="button" onClick={() => setShowForm(false)} className="cal-pill-btn">
                Abbrechen
              </button>
              <button type="submit" disabled={busy} className="btn-primary" style={{ opacity: busy ? 0.6 : 1 }}>
                {busy ? 'Speichern …' : 'Speichern'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

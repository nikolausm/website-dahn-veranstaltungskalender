'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  ClientEvent,
  MONTHS_DE,
  WEEKDAYS_DE,
  ymd,
  parseYmd,
  eventCoversDay,
  formatDateRange,
  formatTime,
} from '@/lib/event-format'
import { organizerColor, getOrganizer } from '@/lib/organizers'

type ViewMode = 'month' | 'list'

function startOfMonthGrid(year: number, month: number): Date {
  const first = new Date(year, month, 1)
  // Montag = 0
  const weekday = (first.getDay() + 6) % 7
  const d = new Date(first)
  d.setDate(first.getDate() - weekday)
  return d
}

export default function CalendarView() {
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [view, setView] = useState<ViewMode>('month')
  const [events, setEvents] = useState<ClientEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<ClientEvent | null>(null)
  const [shareMsg, setShareMsg] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    // Lade den ganzen sichtbaren Jahresbereich, damit Monatswechsel flott sind.
    const from = `${year}-01-01`
    const to = `${year}-12-31`
    fetch(`/api/events?from=${from}&to=${to}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setEvents(data.events || [])
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [year])

  const gridStart = useMemo(() => startOfMonthGrid(year, month), [year, month])
  const days = useMemo(() => {
    const arr: Date[] = []
    for (let i = 0; i < 42; i++) {
      const d = new Date(gridStart)
      d.setDate(gridStart.getDate() + i)
      arr.push(d)
    }
    return arr
  }, [gridStart])

  const eventsByDay = useMemo(() => {
    const map = new Map<string, ClientEvent[]>()
    for (const d of days) {
      const key = ymd(d)
      map.set(
        key,
        events.filter((ev) => eventCoversDay(ev, key))
      )
    }
    return map
  }, [days, events])

  const monthEvents = useMemo(() => {
    const mPrefix = `${year}-${String(month + 1).padStart(2, '0')}`
    return events
      .filter((ev) => {
        const end = ev.end_date || ev.start_date
        return ev.start_date.startsWith(mPrefix) || end.startsWith(mPrefix) ||
          (ev.start_date <= `${mPrefix}-01` && end >= `${mPrefix}-31`)
      })
      .sort((a, b) =>
        a.start_date === b.start_date
          ? (a.start_time || '').localeCompare(b.start_time || '')
          : a.start_date.localeCompare(b.start_date)
      )
  }, [events, year, month])

  function prevMonth() {
    if (month === 0) {
      setMonth(11)
      setYear((y) => y - 1)
    } else setMonth((m) => m - 1)
  }
  function nextMonth() {
    if (month === 11) {
      setMonth(0)
      setYear((y) => y + 1)
    } else setMonth((m) => m + 1)
  }
  function goToday() {
    setYear(today.getFullYear())
    setMonth(today.getMonth())
  }

  async function shareEvent(ev: ClientEvent) {
    const url = `${window.location.origin}/?event=${ev.id}`
    const text = `${ev.title} – ${formatDateRange(ev)}`
    if (navigator.share) {
      try {
        await navigator.share({ title: ev.title, text, url })
        return
      } catch {
        /* abgebrochen */
      }
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      setShareMsg('Link in die Zwischenablage kopiert.')
      setTimeout(() => setShareMsg(''), 2500)
    } catch {
      setShareMsg(url)
    }
  }

  // Deep-Link ?event=ID öffnet direkt die Detailansicht.
  useEffect(() => {
    if (!events.length) return
    const params = new URLSearchParams(window.location.search)
    const id = params.get('event')
    if (id) {
      const ev = events.find((e) => String(e.id) === id)
      if (ev) setSelected(ev)
    }
  }, [events])

  const todayKey = ymd(today)

  return (
    <div>
      {/* Steuerleiste */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={prevMonth} className="cal-nav-btn" aria-label="Vorheriger Monat">
            ‹
          </button>
          <div
            style={{
              minWidth: 210,
              textAlign: 'center',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '1.5rem',
              color: 'var(--color-text)',
            }}
          >
            {MONTHS_DE[month]} {year}
          </div>
          <button onClick={nextMonth} className="cal-nav-btn" aria-label="Nächster Monat">
            ›
          </button>
          <button onClick={goToday} className="cal-pill-btn" style={{ marginLeft: '0.5rem' }}>
            Heute
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'inline-flex', borderRadius: 8, overflow: 'hidden', border: '1px solid rgba(201,149,106,0.4)' }}>
            <button
              onClick={() => setView('month')}
              className="cal-seg-btn"
              style={{ background: view === 'month' ? 'var(--color-primary)' : 'white', color: view === 'month' ? 'white' : 'var(--color-text)' }}
            >
              Monat
            </button>
            <button
              onClick={() => setView('list')}
              className="cal-seg-btn"
              style={{ background: view === 'list' ? 'var(--color-primary)' : 'white', color: view === 'list' ? 'white' : 'var(--color-text)' }}
            >
              Liste
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem' }}>
          Lade Veranstaltungen …
        </div>
      )}

      {!loading && view === 'month' && (
        <div className="cal-grid-wrap">
          <div className="cal-grid cal-grid-head">
            {WEEKDAYS_DE.map((w) => (
              <div key={w} className="cal-weekday">
                {w}
              </div>
            ))}
          </div>
          <div className="cal-grid">
            {days.map((d) => {
              const key = ymd(d)
              const inMonth = d.getMonth() === month
              const dayEvents = eventsByDay.get(key) || []
              const isToday = key === todayKey
              return (
                <div
                  key={key}
                  className="cal-cell"
                  style={{
                    background: inMonth ? 'white' : 'rgba(237,226,220,0.5)',
                    outline: isToday ? '2px solid var(--color-secondary)' : 'none',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: inMonth ? 'var(--color-text)' : 'var(--color-text-muted)',
                      marginBottom: 2,
                    }}
                  >
                    {d.getDate()}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {dayEvents.slice(0, 4).map((ev) => (
                      <button
                        key={ev.id}
                        onClick={() => setSelected(ev)}
                        className="cal-event-chip"
                        style={{ borderLeft: `3px solid ${organizerColor(ev.organizer)}` }}
                        title={`${ev.organizer ? ev.organizer + ' – ' : ''}${ev.title}`}
                      >
                        <span style={{ fontWeight: 700, color: organizerColor(ev.organizer) }}>
                          {ev.organizer ? ev.organizer + ' ' : ''}
                        </span>
                        {ev.title}
                      </button>
                    ))}
                    {dayEvents.length > 4 && (
                      <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                        +{dayEvents.length - 4} weitere
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!loading && view === 'list' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {monthEvents.length === 0 && (
            <div style={{ color: 'var(--color-text-muted)', padding: '1rem 0' }}>
              Keine Veranstaltungen in diesem Monat.
            </div>
          )}
          {monthEvents.map((ev) => (
            <button
              key={ev.id}
              onClick={() => setSelected(ev)}
              className="cal-list-item"
              style={{ borderLeft: `4px solid ${organizerColor(ev.organizer)}` }}
            >
              <div style={{ minWidth: 110, textAlign: 'left' }}>
                <div style={{ fontWeight: 700, color: 'var(--color-text)' }}>
                  {parseYmd(ev.start_date).getDate()}. {MONTHS_DE[parseYmd(ev.start_date).getMonth()]}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  {formatTime(ev)}
                </div>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 700, color: 'var(--color-text)' }}>{ev.title}</div>
                {ev.organizer && (
                  <div style={{ fontSize: '0.85rem', color: organizerColor(ev.organizer) }}>
                    {getOrganizer(ev.organizer).name}
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {shareMsg && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--color-text)',
            color: 'white',
            padding: '0.6rem 1.25rem',
            borderRadius: 8,
            fontSize: '0.9rem',
            zIndex: 1000,
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
          }}
        >
          {shareMsg}
        </div>
      )}

      {/* Detail-Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(42,31,26,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1001,
            padding: '1rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: 14,
              maxWidth: 520,
              width: '100%',
              padding: '2rem',
              position: 'relative',
              boxShadow: '0 12px 48px rgba(0,0,0,0.25)',
            }}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Schließen"
              style={{
                position: 'absolute',
                top: 14,
                right: 16,
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'var(--color-text-muted)',
              }}
            >
              ×
            </button>
            <div
              style={{
                display: 'inline-block',
                background: organizerColor(selected.organizer),
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '0.2rem 0.7rem',
                borderRadius: 20,
                marginBottom: '0.75rem',
              }}
            >
              {getOrganizer(selected.organizer).name}
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.8rem',
                fontWeight: 700,
                color: 'var(--color-text)',
                marginBottom: '0.75rem',
              }}
            >
              {selected.title}
            </h3>
            <div style={{ color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
              📅 {formatDateRange(selected)}
            </div>
            <div style={{ color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
              🕒 {formatTime(selected)}
            </div>
            {selected.location && (
              <div style={{ color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>
                📍 {selected.location}
              </div>
            )}
            {selected.description && (
              <p
                style={{
                  marginTop: '1rem',
                  color: 'var(--color-text)',
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {selected.description}
              </p>
            )}
            {selected.url && (
              <p style={{ marginTop: '0.75rem' }}>
                <a href={selected.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>
                  Mehr Informationen →
                </a>
              </p>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <a
                href={`/api/events/${selected.id}/ics`}
                className="cal-pill-btn"
                style={{ background: 'var(--color-primary)', color: 'white', textDecoration: 'none' }}
              >
                Zum Kalender hinzufügen
              </a>
              <button onClick={() => shareEvent(selected)} className="cal-pill-btn">
                Teilen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

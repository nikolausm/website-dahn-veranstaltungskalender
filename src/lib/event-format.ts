// Reine (client-taugliche) Hilfsfunktionen rund um Veranstaltungs-Daten.

export interface ClientEvent {
  id: number
  title: string
  organizer: string | null
  description: string | null
  location: string | null
  start_date: string
  end_date: string | null
  start_time: string | null
  end_time: string | null
  all_day: number
  url: string | null
}

export const MONTHS_DE = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
]

export const WEEKDAYS_DE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

export function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`
}

export function parseYmd(s: string): Date {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

// Liegt `day` (YYYY-MM-DD) im (inklusiven) Zeitraum des Events?
export function eventCoversDay(ev: ClientEvent, day: string): boolean {
  const end = ev.end_date || ev.start_date
  return ev.start_date <= day && day <= end
}

export function formatDateRange(ev: ClientEvent): string {
  const start = parseYmd(ev.start_date)
  const fmt = (d: Date) =>
    `${d.getDate()}. ${MONTHS_DE[d.getMonth()]} ${d.getFullYear()}`
  if (ev.end_date && ev.end_date !== ev.start_date) {
    return `${fmt(start)} – ${fmt(parseYmd(ev.end_date))}`
  }
  return fmt(start)
}

export function formatTime(ev: ClientEvent): string {
  if (ev.all_day || !ev.start_time) return 'Ganztägig'
  return ev.end_time ? `${ev.start_time} – ${ev.end_time} Uhr` : `${ev.start_time} Uhr`
}

import type { CalendarEvent } from './events'

// Minimaler, abhängigkeitsfreier iCalendar-Generator (RFC 5545).

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

function toICalDate(dateStr: string): string {
  // YYYY-MM-DD -> YYYYMMDD (DATE value, all-day)
  return dateStr.replace(/-/g, '')
}

function toICalDateTime(dateStr: string, timeStr: string): string {
  // Lokale Zeit (TZID Europe/Berlin) -> YYYYMMDDTHHMMSS
  return `${dateStr.replace(/-/g, '')}T${timeStr.replace(':', '')}00`
}

function addDay(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + 1)
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

// Zeilen auf 75 Oktette falten (vereinfacht auf Zeichenbasis).
function foldLine(line: string): string {
  if (line.length <= 75) return line
  const parts: string[] = []
  let rest = line
  parts.push(rest.slice(0, 75))
  rest = rest.slice(75)
  while (rest.length > 74) {
    parts.push(' ' + rest.slice(0, 74))
    rest = rest.slice(74)
  }
  if (rest.length) parts.push(' ' + rest)
  return parts.join('\r\n')
}

function stamp(): string {
  const d = new Date()
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  )
}

export function eventToVEvent(ev: CalendarEvent, domain: string): string[] {
  const lines: string[] = ['BEGIN:VEVENT']
  lines.push(`UID:event-${ev.id}@${domain}`)
  lines.push(`DTSTAMP:${stamp()}`)

  const timed = !ev.all_day && ev.start_time
  if (timed) {
    lines.push(`DTSTART;TZID=Europe/Berlin:${toICalDateTime(ev.start_date, ev.start_time!)}`)
    const endDate = ev.end_date || ev.start_date
    const endTime = ev.end_time || ev.start_time!
    lines.push(`DTEND;TZID=Europe/Berlin:${toICalDateTime(endDate, endTime)}`)
  } else {
    lines.push(`DTSTART;VALUE=DATE:${toICalDate(ev.start_date)}`)
    // Bei all-day ist DTEND exklusiv -> Tag nach dem (inklusiven) Enddatum.
    const lastDay = ev.end_date || ev.start_date
    lines.push(`DTEND;VALUE=DATE:${toICalDate(addDay(lastDay))}`)
  }

  const summary = ev.organizer ? `${ev.organizer} – ${ev.title}` : ev.title
  lines.push(`SUMMARY:${escapeText(summary)}`)
  if (ev.location) lines.push(`LOCATION:${escapeText(ev.location)}`)
  const descParts: string[] = []
  if (ev.description) descParts.push(ev.description)
  if (ev.url) descParts.push(ev.url)
  if (descParts.length) lines.push(`DESCRIPTION:${escapeText(descParts.join('\n'))}`)
  if (ev.url) lines.push(`URL:${escapeText(ev.url)}`)
  lines.push(`LAST-MODIFIED:${stamp()}`)
  lines.push('END:VEVENT')
  return lines
}

export function buildICal(
  events: CalendarEvent[],
  opts: { domain?: string; calName?: string } = {}
): string {
  const domain = opts.domain || 'dahn-veranstaltungskalender'
  const calName = opts.calName || 'Veranstaltungen Dahn'
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//Dahn//Veranstaltungskalender//DE`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(calName)}`,
    'X-WR-TIMEZONE:Europe/Berlin',
  ]
  for (const ev of events) lines.push(...eventToVEvent(ev, domain))
  lines.push('END:VCALENDAR')
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

export function singleEventICal(ev: CalendarEvent, domain?: string): string {
  return buildICal([ev], { domain, calName: ev.title })
}

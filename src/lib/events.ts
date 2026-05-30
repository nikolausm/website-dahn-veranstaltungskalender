import { getDb } from './db'

export interface CalendarEvent {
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
  created_at: string
  updated_at: string
}

export interface EventInput {
  title: string
  organizer?: string | null
  description?: string | null
  location?: string | null
  start_date: string
  end_date?: string | null
  start_time?: string | null
  end_time?: string | null
  all_day?: boolean
  url?: string | null
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TIME_RE = /^\d{2}:\d{2}$/

export function validateEvent(input: Partial<EventInput>): string | null {
  if (!input.title || !input.title.trim()) return 'Titel ist erforderlich.'
  if (!input.start_date || !DATE_RE.test(input.start_date)) return 'Startdatum (YYYY-MM-DD) ist erforderlich.'
  if (input.end_date && !DATE_RE.test(input.end_date)) return 'Enddatum hat ein ungültiges Format.'
  if (input.end_date && input.end_date < input.start_date) return 'Enddatum darf nicht vor dem Startdatum liegen.'
  if (input.start_time && !TIME_RE.test(input.start_time)) return 'Startzeit hat ein ungültiges Format (HH:MM).'
  if (input.end_time && !TIME_RE.test(input.end_time)) return 'Endzeit hat ein ungültiges Format (HH:MM).'
  return null
}

export function listEvents(opts: { from?: string; to?: string } = {}): CalendarEvent[] {
  const db = getDb()
  const clauses: string[] = []
  const params: Record<string, string> = {}
  // An event overlaps the [from, to] window if it starts before `to` ends
  // and its (end or start) is on/after `from`.
  if (opts.to) {
    clauses.push('start_date <= @to')
    params.to = opts.to
  }
  if (opts.from) {
    clauses.push("COALESCE(end_date, start_date) >= @from")
    params.from = opts.from
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  return db
    .prepare(
      `SELECT * FROM events ${where} ORDER BY start_date ASC, start_time ASC, title ASC`
    )
    .all(params) as CalendarEvent[]
}

export function getEvent(id: number): CalendarEvent | undefined {
  return getDb().prepare('SELECT * FROM events WHERE id = ?').get(id) as
    | CalendarEvent
    | undefined
}

function normalize(input: EventInput) {
  return {
    title: input.title.trim(),
    organizer: input.organizer?.trim() || null,
    description: input.description?.trim() || null,
    location: input.location?.trim() || null,
    start_date: input.start_date,
    end_date: input.end_date || null,
    start_time: input.start_time || null,
    end_time: input.end_time || null,
    all_day: input.all_day === false ? 0 : 1,
    url: input.url?.trim() || null,
  }
}

export function createEvent(input: EventInput): CalendarEvent {
  const db = getDb()
  const v = normalize(input)
  const res = db
    .prepare(
      `INSERT INTO events
        (title, organizer, description, location, start_date, end_date, start_time, end_time, all_day, url)
       VALUES
        (@title, @organizer, @description, @location, @start_date, @end_date, @start_time, @end_time, @all_day, @url)`
    )
    .run(v)
  return getEvent(Number(res.lastInsertRowid))!
}

export function updateEvent(id: number, input: EventInput): CalendarEvent | undefined {
  const db = getDb()
  const v = normalize(input)
  const res = db
    .prepare(
      `UPDATE events SET
        title = @title, organizer = @organizer, description = @description,
        location = @location, start_date = @start_date, end_date = @end_date,
        start_time = @start_time, end_time = @end_time, all_day = @all_day,
        url = @url, updated_at = datetime('now')
       WHERE id = @id`
    )
    .run({ ...v, id })
  if (res.changes === 0) return undefined
  return getEvent(id)
}

export function deleteEvent(id: number): boolean {
  const res = getDb().prepare('DELETE FROM events WHERE id = ?').run(id)
  return res.changes > 0
}

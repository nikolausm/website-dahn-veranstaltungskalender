import { NextRequest } from 'next/server'
import { getEvent } from '@/lib/events'
import { singleEventICal } from '@/lib/ical'

export const dynamic = 'force-dynamic'

// Einzelne Veranstaltung als .ics herunterladen ("Zu meinem Kalender hinzufügen").
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idStr } = await params
  const id = Number(idStr)
  if (!Number.isInteger(id) || id <= 0) {
    return new Response('Ungültige ID', { status: 400 })
  }
  const event = getEvent(id)
  if (!event) return new Response('Nicht gefunden', { status: 404 })

  const domain = req.headers.get('host') || 'dahn-veranstaltungskalender'
  const ics = singleEventICal(event, domain)
  return new Response(ics, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="event-${id}.ics"`,
    },
  })
}

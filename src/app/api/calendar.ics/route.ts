import { NextRequest } from 'next/server'
import { listEvents } from '@/lib/events'
import { buildICal } from '@/lib/ical'

export const dynamic = 'force-dynamic'

// Voller Kalender-Feed. Eignet sich zum Abonnieren (webcal://) und zum Download.
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const from = searchParams.get('from') || undefined
  const to = searchParams.get('to') || undefined
  const events = listEvents({ from, to })
  const domain = req.headers.get('host') || 'dahn-veranstaltungskalender'
  const ics = buildICal(events, { domain, calName: 'Veranstaltungen Dahn' })

  return new Response(ics, {
    status: 200,
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="veranstaltungen-dahn.ics"',
      'Cache-Control': 'public, max-age=600',
    },
  })
}

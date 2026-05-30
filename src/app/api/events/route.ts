import { NextRequest, NextResponse } from 'next/server'
import { createEvent, listEvents, validateEvent, type EventInput } from '@/lib/events'
import { getSessionUser } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const from = searchParams.get('from') || undefined
  const to = searchParams.get('to') || undefined
  const events = listEvents({ from, to })
  return NextResponse.json({ events })
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Nicht autorisiert.' }, { status: 401 })
  }
  let body: Partial<EventInput>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ungültiger Request-Body.' }, { status: 400 })
  }
  const err = validateEvent(body)
  if (err) return NextResponse.json({ error: err }, { status: 400 })
  const event = createEvent(body as EventInput)
  return NextResponse.json({ event }, { status: 201 })
}

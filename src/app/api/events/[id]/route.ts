import { NextRequest, NextResponse } from 'next/server'
import {
  deleteEvent,
  getEvent,
  updateEvent,
  validateEvent,
  type EventInput,
} from '@/lib/events'
import { getSessionUser } from '@/lib/auth'

export const dynamic = 'force-dynamic'

function parseId(idStr: string): number | null {
  const id = Number(idStr)
  return Number.isInteger(id) && id > 0 ? id : null
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idStr } = await params
  const id = parseId(idStr)
  if (!id) return NextResponse.json({ error: 'Ungültige ID.' }, { status: 400 })
  const event = getEvent(id)
  if (!event) return NextResponse.json({ error: 'Nicht gefunden.' }, { status: 404 })
  return NextResponse.json({ event })
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Nicht autorisiert.' }, { status: 401 })

  const { id: idStr } = await params
  const id = parseId(idStr)
  if (!id) return NextResponse.json({ error: 'Ungültige ID.' }, { status: 400 })

  let body: Partial<EventInput>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ungültiger Request-Body.' }, { status: 400 })
  }
  const err = validateEvent(body)
  if (err) return NextResponse.json({ error: err }, { status: 400 })

  const event = updateEvent(id, body as EventInput)
  if (!event) return NextResponse.json({ error: 'Nicht gefunden.' }, { status: 404 })
  return NextResponse.json({ event })
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'Nicht autorisiert.' }, { status: 401 })

  const { id: idStr } = await params
  const id = parseId(idStr)
  if (!id) return NextResponse.json({ error: 'Ungültige ID.' }, { status: 400 })

  const ok = deleteEvent(id)
  if (!ok) return NextResponse.json({ error: 'Nicht gefunden.' }, { status: 404 })
  return NextResponse.json({ ok: true })
}

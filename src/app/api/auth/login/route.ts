import { NextRequest, NextResponse } from 'next/server'
import { createSession, verifyCredentials } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  let body: { email?: string; password?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ungültiger Request.' }, { status: 400 })
  }
  if (!body.email || !body.password) {
    return NextResponse.json({ error: 'E-Mail und Passwort erforderlich.' }, { status: 400 })
  }
  const user = await verifyCredentials(body.email, body.password)
  if (!user) {
    return NextResponse.json({ error: 'E-Mail oder Passwort falsch.' }, { status: 401 })
  }
  await createSession(user)
  return NextResponse.json({ user })
}

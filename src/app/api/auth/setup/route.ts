import { NextRequest, NextResponse } from 'next/server'
import { countUsers, createUser, findUserByEmail, createSession } from '@/lib/auth'

export const dynamic = 'force-dynamic'

// Legt den ersten Admin-Account an. Funktioniert nur, solange noch kein
// Benutzer existiert (Bootstrapping). Danach werden neue Accounts über das
// Seed-Skript oder eine spätere Nutzerverwaltung angelegt.
export async function GET() {
  return NextResponse.json({ needsSetup: countUsers() === 0 })
}

export async function POST(req: NextRequest) {
  if (countUsers() > 0) {
    return NextResponse.json(
      { error: 'Setup bereits abgeschlossen. Es existiert bereits ein Konto.' },
      { status: 403 }
    )
  }
  let body: { email?: string; password?: string; name?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Ungültiger Request.' }, { status: 400 })
  }
  const { email, password, name } = body
  if (!email || !password) {
    return NextResponse.json({ error: 'E-Mail und Passwort erforderlich.' }, { status: 400 })
  }
  if (password.length < 8) {
    return NextResponse.json({ error: 'Das Passwort muss mindestens 8 Zeichen lang sein.' }, { status: 400 })
  }
  if (findUserByEmail(email)) {
    return NextResponse.json({ error: 'Diese E-Mail ist bereits vergeben.' }, { status: 409 })
  }
  const user = await createUser(email, password, name)
  await createSession({ id: user.id, email: user.email, name: user.name, role: user.role })
  return NextResponse.json({ user: { id: user.id, email: user.email, name: user.name, role: user.role } }, { status: 201 })
}

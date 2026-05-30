import 'server-only'
import bcrypt from 'bcryptjs'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { getDb } from './db'

export const SESSION_COOKIE = 'dahn_session'
const SESSION_TTL = 60 * 60 * 8 // 8 hours

export interface UserRow {
  id: number
  email: string
  name: string | null
  password_hash: string
  role: string
}

export interface SessionUser {
  id: number
  email: string
  name: string | null
  role: string
}

function secret(): Uint8Array {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 16) {
    throw new Error(
      'AUTH_SECRET fehlt oder ist zu kurz. Bitte eine zufällige Zeichenkette (>=32 Zeichen) in .env setzen.'
    )
  }
  return new TextEncoder().encode(s)
}

export function findUserByEmail(email: string): UserRow | undefined {
  return getDb()
    .prepare('SELECT * FROM users WHERE email = ?')
    .get(email.trim().toLowerCase()) as UserRow | undefined
}

export async function createUser(
  email: string,
  password: string,
  name?: string,
  role = 'admin'
): Promise<UserRow> {
  const hash = await bcrypt.hash(password, 10)
  const res = getDb()
    .prepare(
      'INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)'
    )
    .run(email.trim().toLowerCase(), name || null, hash, role)
  return getDb()
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(Number(res.lastInsertRowid)) as UserRow
}

export async function verifyCredentials(
  email: string,
  password: string
): Promise<SessionUser | null> {
  const user = findUserByEmail(email)
  if (!user) return null
  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return null
  return { id: user.id, email: user.email, name: user.name, role: user.role }
}

async function signSession(user: SessionUser): Promise<string> {
  return new SignJWT({ email: user.email, name: user.name, role: user.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(user.id))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL}s`)
    .sign(secret())
}

export async function createSession(user: SessionUser): Promise<void> {
  const token = await signSession(user)
  const store = await cookies()
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL,
  })
}

export async function destroySession(): Promise<void> {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret())
    return {
      id: Number(payload.sub),
      email: String(payload.email),
      name: (payload.name as string) ?? null,
      role: String(payload.role),
    }
  } catch {
    return null
  }
}

export function countUsers(): number {
  const row = getDb().prepare('SELECT COUNT(*) AS c FROM users').get() as {
    c: number
  }
  return row.c
}

import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Veranstaltungskalender Dahn – Termine im Dahner Felsenland',
  description:
    'Der interaktive Veranstaltungskalender für Dahn und das Dahner Felsenland. Alle Termine der Vereine auf einen Blick – mit iCal-Export und Abo-Funktion.',
  keywords:
    'Veranstaltungen Dahn, Veranstaltungskalender Dahner Felsenland, Termine Dahn, Events Dahn, Vereine Dahn',
  openGraph: {
    title: 'Veranstaltungskalender Dahn',
    description:
      'Alle Veranstaltungen im Dahner Felsenland auf einen Blick – mit Kalender-Abo und Export.',
    locale: 'de_DE',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        {/* Navigation */}
        <nav
          style={{
            background: 'white',
            borderBottom: '1px solid rgba(201,149,106,0.2)',
            padding: '0 1.5rem',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 2px 12px rgba(42,31,26,0.05)',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 70,
              gap: '2rem',
            }}
          >
            <Link href="/" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.4rem',
                  color: 'var(--color-text)',
                  lineHeight: 1.1,
                }}
              >
                <span style={{ color: 'var(--color-primary)' }}>Veranstaltungen</span>{' '}
                <span style={{ color: 'var(--color-text)' }}>Dahn</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.7rem',
                  color: 'var(--color-text-muted)',
                  letterSpacing: '0.05em',
                }}
              >
                Dahner Felsenland
              </div>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>
                Kalender
              </Link>
              <Link href="/admin" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>
                Admin
              </Link>
              <a
                href="/api/calendar.ics"
                style={{
                  background: 'var(--color-primary)',
                  color: 'white',
                  padding: '0.5rem 1.25rem',
                  borderRadius: 50,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-body)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Kalender abonnieren
              </a>
            </div>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer
          style={{
            background: 'var(--color-text)',
            color: 'rgba(245,237,232,0.8)',
            padding: '2.5rem 1.5rem',
            marginTop: '3rem',
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <p style={{ fontSize: '0.9rem', opacity: 0.7, fontFamily: 'var(--font-body)' }}>
              Veranstaltungskalender Dahn &amp; Dahner Felsenland
            </p>
            <p style={{ fontSize: '0.85rem', opacity: 0.5, fontFamily: 'var(--font-body)' }}>
              © {new Date().getFullYear()} – Alle Angaben ohne Gewähr.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}

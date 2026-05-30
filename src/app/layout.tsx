import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Hair and Nails Hauenstein – Friseur & Nagelstudio | Online-Terminbuchung',
  description: 'Hair and Nails in Hauenstein: Friseur und Nagelstudio unter einem Dach. Jetzt online Termin buchen. Hauptstraße 5, 76846 Hauenstein.',
  keywords: 'Friseur Hauenstein, Nagelstudio Hauenstein, Haare schneiden Hauenstein, Nageldesign Pfalz, Online-Terminbuchung Friseur',
  openGraph: {
    title: 'Hair and Nails Hauenstein – Friseur & Nagelstudio',
    description: 'Ihr Kombi-Salon für Haar und Nägel in Hauenstein. Online-Terminbuchung.',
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
        <nav style={{
          background: 'white',
          borderBottom: '1px solid rgba(201,149,106,0.2)',
          padding: '0 1.5rem',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 2px 12px rgba(42,31,26,0.05)',
        }}>
          <div style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 70,
            gap: '2rem',
          }}>
            {/* Wordmark Logo */}
            <div style={{ textAlign: 'left' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.4rem',
                color: 'var(--color-text)',
                lineHeight: 1.1,
                letterSpacing: '-0.01em',
              }}>
                <span style={{ color: 'var(--color-primary)' }}>Hair</span>
                {' '}
                <span style={{ color: 'var(--color-secondary)' }}>&amp;</span>
                {' '}
                <span style={{ color: 'var(--color-text)' }}>Nails</span>
              </div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                color: 'var(--color-text-muted)',
                letterSpacing: '0.05em',
              }}>Hauenstein</div>
            </div>

            {/* Nav Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link href="/" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>Startseite</Link>
              <Link href="/leistungen" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>Leistungen</Link>
              <Link href="/galerie" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>Galerie</Link>
              <Link href="/ueber-uns" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>Über uns</Link>
              <Link href="/kontakt" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 600 }}>Kontakt</Link>
              <a
                href="#termin"
                style={{
                  background: 'var(--color-primary)',
                  color: 'white',
                  padding: '0.5rem 1.25rem',
                  borderRadius: 50,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-body)',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                Termin buchen
              </a>
            </div>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer style={{
          background: 'var(--color-text)',
          color: 'rgba(245,237,232,0.8)',
          padding: '3.5rem 1.5rem 2rem',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2.5rem',
              marginBottom: '2.5rem',
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--color-primary)', marginBottom: '0.75rem', letterSpacing: '-0.01em' }}>
                  <span style={{ color: 'var(--color-primary)' }}>Hair</span>
                  {' '}
                  <span style={{ color: 'var(--color-secondary)' }}>&amp;</span>
                  {' '}
                  <span style={{ color: 'rgba(245,237,232,0.9)' }}>Nails</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(245,237,232,0.6)', fontFamily: 'var(--font-body)', lineHeight: 1.8 }}>
                  Friseur &amp; Nagelstudio<br />
                  Hauptstraße 5<br />
                  76846 Hauenstein (Pfalz)
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'rgba(245,237,232,0.9)', marginBottom: '0.75rem' }}>Leistungen</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(245,237,232,0.6)', fontFamily: 'var(--font-body)', lineHeight: 2 }}>
                  <Link href="/leistungen" style={{ color: 'rgba(245,237,232,0.6)' }}>Haarschneiden</Link><br />
                  <Link href="/leistungen" style={{ color: 'rgba(245,237,232,0.6)' }}>Farbe & Strähnchen</Link><br />
                  <Link href="/leistungen" style={{ color: 'rgba(245,237,232,0.6)' }}>Nageldesign</Link><br />
                  <Link href="/leistungen" style={{ color: 'rgba(245,237,232,0.6)' }}>Maniküre & Pediküre</Link>
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'rgba(245,237,232,0.9)', marginBottom: '0.75rem' }}>Öffnungszeiten</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(245,237,232,0.6)', fontFamily: 'var(--font-body)', lineHeight: 2 }}>
                  Montag: Geschlossen<br />
                  Dienstag – Samstag: 09:00 – 18:00<br />
                  Sonntag: Geschlossen
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(245,237,232,0.4)', marginTop: '0.5rem', fontFamily: 'var(--font-body)' }}>
                  *Bitte Öffnungszeiten vor Besuch verifizieren
                </p>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1rem', color: 'rgba(245,237,232,0.9)', marginBottom: '0.75rem' }}>Online buchen</div>
                <div style={{ fontSize: '0.9rem', color: 'rgba(245,237,232,0.6)', fontFamily: 'var(--font-body)', lineHeight: 1.8 }}>
                  Termin online buchen:<br />
                  <a href="#termin" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>Jetzt Termin sichern →</a><br /><br />
                  Instagram:<br />
                  <a href="https://instagram.com/huenails_" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-secondary)' }}>@huenails_</a>
                </div>
              </div>
            </div>
            <div style={{
              borderTop: '1px solid rgba(245,237,232,0.1)',
              paddingTop: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}>
              <p style={{ fontSize: '0.85rem', opacity: 0.5, fontFamily: 'var(--font-body)' }}>
                © {new Date().getFullYear()} Hair and Nails Hauenstein. Alle Rechte vorbehalten.
              </p>
              <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem', fontFamily: 'var(--font-body)' }}>
                <a href="/impressum" style={{ color: 'rgba(245,237,232,0.6)' }}>Impressum</a>
                <a href="/datenschutz" style={{ color: 'rgba(245,237,232,0.6)' }}>Datenschutz</a>
              </div>
            </div>
          </div>
        </footer>

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              "name": "Hair and Nails Hauenstein",
              "description": "Friseur und Nagelstudio unter einem Dach in Hauenstein.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Hauptstraße 5",
                "addressLocality": "Hauenstein",
                "postalCode": "76846",
                "addressCountry": "DE"
              },
              "openingHoursSpecification": [
                { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], "opens": "09:00", "closes": "18:00" },
              ],
              "priceRange": "€€",
              "url": "https://hair-and-nails-hauenstein.minicon.eu",
            })
          }}
        />
      </body>
    </html>
  )
}

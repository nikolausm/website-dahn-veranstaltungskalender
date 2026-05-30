import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontakt & Anfahrt – Hair and Nails Hauenstein | Friseur & Nagelstudio',
  description: 'Kontakt und Anfahrt zu Hair and Nails Hauenstein. Friseur und Nagelstudio, Hauptstraße 5, 76846 Hauenstein.',
}

export default function Kontakt() {
  return (
    <main>
      {/* Header */}
      <section style={{
        background: 'linear-gradient(135deg, #F5EDE8 0%, #E8D5CE 50%, #D4B8B8 100%)',
        padding: '4rem 1.5rem 3rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--color-secondary)',
            marginBottom: '0.75rem',
          }}>Standort & Kontakt</div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--color-text)',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Kontakt &amp; Anfahrt
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.8,
          }}>
            Wir freuen uns auf Sie in Hauenstein!
          </p>
        </div>
      </section>

      {/* Kontakt-Details + Öffnungszeiten */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
          }}>

            {/* Kontakt */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                color: 'var(--color-text)',
                marginBottom: '2rem',
                fontWeight: 700,
              }}>
                So erreichen Sie uns
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)',
                    marginBottom: '0.5rem',
                    fontWeight: 700,
                  }}>Adresse</h3>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.7,
                  }}>
                    Hair and Nails Hauenstein<br />
                    Hauptstraße 5<br />
                    76846 Hauenstein (Pfalz)
                  </p>
                </div>

                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)',
                    marginBottom: '0.5rem',
                    fontWeight: 700,
                  }}>Telefon</h3>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.7,
                  }}>
                    <em>Telefonnummer wird noch ergänzt.</em><br />
                    <span style={{ fontSize: '0.85rem' }}>
                      (Kontaktdaten werden aktuell telefonisch beschafft)
                    </span>
                  </p>
                </div>

                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)',
                    marginBottom: '0.5rem',
                    fontWeight: 700,
                  }}>E-Mail</h3>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.95rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.7,
                  }}>
                    <em>E-Mail-Adresse wird noch ergänzt.</em><br />
                    <span style={{ fontSize: '0.85rem' }}>
                      (Kontaktdaten werden aktuell telefonisch beschafft)
                    </span>
                  </p>
                </div>

                <div>
                  <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1rem',
                    color: 'var(--color-primary)',
                    marginBottom: '0.5rem',
                    fontWeight: 700,
                  }}>Instagram</h3>
                  <a
                    href="https://instagram.com/huenails_"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      color: 'var(--color-secondary)',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    @huenails_
                  </a>
                </div>
              </div>
            </div>

            {/* Öffnungszeiten */}
            <div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                color: 'var(--color-text)',
                marginBottom: '2rem',
                fontWeight: 700,
              }}>
                Öffnungszeiten
              </h2>

              <div style={{
                background: 'var(--color-bg)',
                borderRadius: 12,
                overflow: 'hidden',
                marginBottom: '1rem',
              }}>
                {[
                  { tag: 'Montag', zeit: 'Geschlossen', offen: false },
                  { tag: 'Dienstag', zeit: '09:00 – 18:00', offen: true },
                  { tag: 'Mittwoch', zeit: '09:00 – 18:00', offen: true },
                  { tag: 'Donnerstag', zeit: '09:00 – 18:00', offen: true },
                  { tag: 'Freitag', zeit: '09:00 – 18:00', offen: true },
                  { tag: 'Samstag', zeit: '09:00 – 18:00', offen: true },
                  { tag: 'Sonntag', zeit: 'Geschlossen', offen: false },
                ].map((t, i) => (
                  <div key={t.tag} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.85rem 1.25rem',
                    borderBottom: i < 6 ? '1px solid rgba(201,149,106,0.15)' : 'none',
                    background: t.offen ? 'rgba(201,149,106,0.05)' : 'transparent',
                    fontFamily: 'var(--font-body)',
                  }}>
                    <span style={{
                      fontWeight: t.offen ? 700 : 400,
                      color: t.offen ? 'var(--color-text)' : 'var(--color-text-muted)',
                    }}>{t.tag}</span>
                    <span style={{
                      color: t.offen ? 'var(--color-primary)' : 'var(--color-text-muted)',
                      fontSize: t.offen ? '1rem' : '0.9rem',
                      fontWeight: t.offen ? 700 : 400,
                    }}>{t.zeit}</span>
                  </div>
                ))}
              </div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
                fontStyle: 'italic',
              }}>
                *Öffnungszeiten nach Verifikation mit Inhaber. Bitte vor Besuch telefonisch bestätigen.
              </p>

              {/* Hinweis zu Kontaktdaten */}
              <div style={{
                background: 'rgba(181,115,138,0.08)',
                border: '1px solid rgba(181,115,138,0.2)',
                borderRadius: 12,
                padding: '1.25rem',
                marginTop: '1.5rem',
              }}>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.6,
                }}>
                  💡 <strong>Noch keine Kontaktdaten?</strong><br />
                  Die telefonische Kontaktaufnahme ist erfolgt – die Kontaktdaten werden
                  in Kürze auf dieser Website ergänzt.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Karte */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'var(--color-text)',
            marginBottom: '1.5rem',
            textAlign: 'center',
            fontWeight: 700,
          }}>
            Anfahrt
          </h2>
          <div style={{
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(42,31,26,0.08)',
          }}>
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=7.870%2C49.170%2C7.930%2C49.210&layer=mapnik&marker=49.190%2C7.900"
              width="100%"
              height="400"
              style={{ border: 'none', display: 'block' }}
              loading="lazy"
              title="Anfahrt Hair and Nails Hauenstein"
            />
          </div>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            marginTop: '1.5rem',
            flexWrap: 'wrap',
          }}>
            <a
              href="https://www.openstreetmap.org/?mlat=49.190&mlon=7.900#map=16/49.190/7.900"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              In OpenStreetMap öffnen
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=49.190,7.900"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                background: 'var(--color-secondary)',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: 4,
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Route planen (Google Maps)
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

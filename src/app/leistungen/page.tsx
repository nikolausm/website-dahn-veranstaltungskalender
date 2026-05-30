import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Leistungen – Hair and Nails Hauenstein | Friseur & Nagelstudio',
  description: 'Alle Leistungen von Hair and Nails Hauenstein: Haarschneiden, Farbe, Nageldesign, Maniküre, Pediküre und mehr. Preise nach Abstimmung.',
}

export default function Leistungen() {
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
          }}>Unser Angebot</div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--color-text)',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Unsere Leistungen
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.8,
          }}>
            Alles aus einer Hand: Professionelles Haarstyling und kreatives Nageldesign
            in Ihrem Kombi-Salon in Hauenstein.
          </p>
        </div>
      </section>

      {/* Friseur */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }}>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-primary)',
              marginBottom: '0.75rem',
            }}>Haarstyling</div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--color-text)',
              marginBottom: '0.75rem',
              fontWeight: 700,
            }}>Friseur-Services</h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.7,
              maxWidth: 600,
            }}>
              Von klassischem Haarschnitt bis hin zu kreativen Farbkonzepten –
              wir verwirklichen Ihren Traumlook.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                title: 'Haarschneiden',
                desc: 'Präziser Haarschnitt nach Ihren Wünschen – klassisch oder modern. Inklusive Beratung und Styling.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Waschen & Föhnen',
                desc: 'Professionelles Haarewaschen mit hochwertigen Produkten, sanftes Föhnen und perfektes Styling.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Farbe & Strähnchen',
                desc: 'Ganzheitliche oder partielle Haarfarbe, Strähnchen, Balayage – für natürlich strahlende Ergebnisse.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Hochsteckfrisuren',
                desc: 'Elegante Hochsteckfrisuren für Hochzeiten, Events und besondere Anlässe. Individuell und professionell.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Herrenhaarschnitte',
                desc: 'Klassische und moderne Herrenhaarschnitte. Auch Bartrasur und Bartpflege aus einer Hand.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Behandlung & Pflege',
                desc: 'Tiefenpflege, Haarkuren und Intensivbehandlungen für gesundes, strahlendes Haar.',
                price: 'Preise nach Abstimmung',
              },
            ].map((service, i) => (
              <div key={i} style={{
                background: 'var(--color-bg)',
                borderRadius: 12,
                padding: '1.75rem',
                border: '1px solid rgba(201,149,106,0.15)',
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem',
                  fontWeight: 700,
                }}>{service.title}</h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  marginBottom: '1rem',
                }}>{service.desc}</p>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                }}>{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nagelstudio */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem' }}>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-secondary)',
              marginBottom: '0.75rem',
            }}>Nail Art</div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--color-text)',
              marginBottom: '0.75rem',
              fontWeight: 700,
            }}>Nagelstudio</h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--color-text-muted)',
              lineHeight: 1.7,
              maxWidth: 600,
            }}>
              Professionelles Nageldesign für jeden Anlass – von klassischer Maniküre
              bis hin zu kreativer Nail Art.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                title: 'Maniküre',
                desc: 'Klassische und professionelle Maniküre – Nagelpflege, Feilen, Cuticle-Pflege und perfekter Lackabschluss.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Gel-Nägel',
                desc: 'Dauerhafte Nagelverstärkung mit Gel – für stabile, natürliche Nägel, die wochenlang halten.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Nagelmodellage',
                desc: 'Individuelle Nagelmodellage für die perfekte Länge und Form. French, Farbe oder Nail Art.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Pediküre',
                desc: 'Professionelle Fußpflege mit Nagelpflege, Hornhautentfernung und Kosmetik – verwöhnen lassen.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Nail Art',
                desc: 'Kreative Nagelkunst – von dezenten Akzenten bis hin zu auffälligen Designs. Trends und Individualität.',
                price: 'Preise nach Abstimmung',
              },
              {
                title: 'Nagelreparatur',
                desc: 'Schnelle Nagelreparatur bei Bruch oder Rissen – damit Ihre Nägel immer perfekt aussehen.',
                price: 'Preise nach Abstimmung',
              },
            ].map((service, i) => (
              <div key={i} style={{
                background: 'white',
                borderRadius: 12,
                padding: '1.75rem',
                boxShadow: '0 2px 12px rgba(42,31,26,0.05)',
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.3rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem',
                  fontWeight: 700,
                }}>{service.title}</h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  marginBottom: '1rem',
                }}>{service.desc}</p>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.85rem',
                  color: 'var(--color-secondary)',
                  fontWeight: 700,
                }}>{service.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'linear-gradient(135deg, var(--color-secondary) 0%, #9A5E74 100%)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            color: 'white',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Jetzt Termin für Ihre Wunschbehandlung buchen
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '2rem',
            lineHeight: 1.7,
          }}>
            Sagen Sie uns, was Sie sich wünschen – wir beraten Sie gerne.
          </p>
          <a
            href="/kontakt"
            style={{
              display: 'inline-block',
              background: 'white',
              color: 'var(--color-text)',
              padding: '0.85rem 2.5rem',
              borderRadius: 4,
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '1rem',
              textDecoration: 'none',
            }}
          >
            Termin vereinbaren
          </a>
        </div>
      </section>
    </main>
  )
}

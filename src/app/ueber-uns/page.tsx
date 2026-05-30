import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Über uns – Hair and Nails Hauenstein | Ihr Kombi-Salon',
  description: 'Hair and Nails Hauenstein – Ihr Kombi-Salon für Friseur und Nagelstudio in Hauenstein. Alles unter einem Dach.',
}

export default function UeberUns() {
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
          }}>Unsere Geschichte</div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--color-text)',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Über Hair and Nails
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.8,
          }}>
            Ihr Kombi-Salon für Haar und Nägel in Hauenstein –
            Friseur und Nagelstudio unter einem Dach.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: 'var(--color-secondary)',
                marginBottom: '0.75rem',
              }}>Unsere Vision</div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                color: 'var(--color-text)',
                marginBottom: '1.5rem',
                fontWeight: 700,
              }}>
                Schönheit mit Leidenschaft
              </h2>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.8,
                marginBottom: '1.25rem',
              }}>
                Hair and Nails Hauenstein ist Ihr lokaler Kombi-Salon für Haar und Nägel
                im Herzen der Südwestpfalz. Mit Leidenschaft und Fachkompetenz verwöhnen
                wir Sie – ob klassischer Haarschnitt, kreative Farbgebung oder
                professionelles Nageldesign.
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.8,
              }}>
                Unser Ziel: Jeder Besuch bei uns soll ein Moment der Entspannung sein –
                Sie vertrauen uns Ihr Aussehen an, und wir geben alles,
                um Sie glücklich zu machen.
              </p>
            </div>
            <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '4/3' }}>
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&q=80"
                alt="Salon Interior"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Werte */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
            }}>
              Was uns ausmacht
            </h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2rem',
          }}>
            {[
              {
                icon: '✦',
                title: 'Alles unter einem Dach',
                desc: 'Friseur und Nagelstudio an einem Ort – ein Termin, alles erledigt.',
              },
              {
                icon: '✦',
                title: 'Individuell & persönlich',
                desc: 'Kein anonymer Großsalon. Wir kennen unsere Kunden und beraten persönlich.',
              },
              {
                icon: '✦',
                title: 'Modern & kreativ',
                desc: 'Wir bilden uns ständig weiter – für aktuelle Trends in Haar und Nagel.',
              },
              {
                icon: '✦',
                title: 'Lokal & verwurzelt',
                desc: 'In Hauenstein zu Hause – für die Menschen in der Südwestpfalz da.',
              },
            ].map((value, i) => (
              <div key={i} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: 12,
                boxShadow: '0 2px 16px rgba(42,31,26,0.05)',
                borderTop: '3px solid var(--color-primary)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  color: 'var(--color-primary)',
                  marginBottom: '1rem',
                }}>{value.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem',
                  fontWeight: 700,
                }}>{value.title}</h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphäre */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {[
              { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', alt: 'Salon Atmosphere 1' },
              { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', alt: 'Salon Atmosphere 2' },
              { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', alt: 'Nail Art' },
            ].map((img, i) => (
              <div key={i} style={{ borderRadius: 8, overflow: 'hidden', aspectRatio: '4/3' }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 500, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            color: 'white',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Überzeugt?
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: '2rem',
            lineHeight: 1.7,
          }}>
            Dann freuen wir uns, Sie bald bei uns begrüßen zu dürfen.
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

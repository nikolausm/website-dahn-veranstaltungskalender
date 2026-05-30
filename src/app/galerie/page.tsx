import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Galerie – Hair and Nails Hauenstein | Unsere Arbeit',
  description: 'Entdecken Sie unsere Arbeit: Frisuren, Nageldesigns und Salon-Atmosphäre bei Hair and Nails Hauenstein.',
}

export default function Galerie() {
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
          }}>Portfolio</div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            color: 'var(--color-text)',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Unsere Arbeit
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.8,
          }}>
            Ein Einblick in unsere Welt aus Haar und Nagel –
            von elegantem Haarstyling bis hin zu kreativem Nageldesign.
          </p>
        </div>
      </section>

      {/* Hair Gallery */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
              marginBottom: '0.5rem',
            }}>Haarstyling</h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'var(--color-text-muted)',
            }}>
              Frisuren und Haarstyling aus unserem Salon
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}>
            {[
              { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', alt: 'Haarstyling 1' },
              { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', alt: 'Haarstyling 2' },
              { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80', alt: 'Salon 1' },
              { src: 'https://images.unsplash.com/photo-1605980776413-4e1e6e1c5c81?w=600&q=80', alt: 'Haarstyling 3' },
              { src: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=600&q=80', alt: 'Haarstyling 4' },
              { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80', alt: 'Maniküre' },
            ].map((img, i) => (
              <div key={i} style={{
                borderRadius: 8,
                overflow: 'hidden',
                aspectRatio: '4/5',
              }}>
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

      {/* Nail Gallery */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
              marginBottom: '0.5rem',
            }}>Nageldesign</h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'var(--color-text-muted)',
            }}>
              Professionelles Nageldesign und Nail Art
            </p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '16px',
          }}>
            {[
              { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', alt: 'Nageldesign 1' },
              { src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80', alt: 'Nageldesign 2' },
              { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80', alt: 'Nageldesign 3' },
              { src: 'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&q=80', alt: 'Nageldesign 4' },
            ].map((img, i) => (
              <div key={i} style={{
                borderRadius: 8,
                overflow: 'hidden',
                aspectRatio: '4/5',
              }}>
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

      {/* Instagram CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #C9956A 0%, #B5738A 100%)',
        padding: '4rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 500, margin: '0 auto' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            color: 'white',
            marginBottom: '1rem',
            fontWeight: 700,
          }}>
            Mehr Inspiration?
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '2rem',
            lineHeight: 1.7,
          }}>
            Folgen Sie uns auf Instagram für tägliche Updates und neue Styles.
          </p>
          <a
            href="https://instagram.com/huenails_"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'white',
              color: 'var(--color-text)',
              padding: '0.75rem 2rem',
              borderRadius: 50,
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            @huenails_
          </a>
        </div>
      </section>
    </main>
  )
}

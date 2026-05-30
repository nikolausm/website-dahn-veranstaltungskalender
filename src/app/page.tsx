'use client'

export default function Home() {
  return (
    <main>
      {/* Hero — Parallax */}
      <section style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, #F5EDE8 0%, #E8D5CE 40%, #D4B8B8 80%, #B5738A 100%)',
      }}>
        {/* Parallax decorative blobs */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'rgba(181,115,138,0.2)',
          filter: 'blur(80px)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'rgba(201,149,106,0.2)',
          filter: 'blur(100px)',
        }} />
        <div style={{
          position: 'absolute',
          top: '30%',
          left: '20%',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'rgba(232,180,184,0.25)',
          filter: 'blur(40px)',
        }} />

        <div style={{
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
          maxWidth: 800,
          padding: '0 2rem',
        }}>
          {/* Label */}
          <div style={{
            display: 'inline-block',
            background: 'rgba(201,149,106,0.2)',
            border: '1px solid rgba(201,149,106,0.4)',
            borderRadius: 50,
            padding: '0.4rem 1.25rem',
            fontSize: '0.85rem',
            color: '#A87852',
            fontFamily: 'var(--font-body)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
          }}>
            Hauptstraße 5 · 76846 Hauenstein
          </div>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
            color: 'var(--color-text)',
            lineHeight: 1.05,
            marginBottom: '1.5rem',
            fontWeight: 700,
          }}>
            Dein Kombi-Salon
            <br />
            <span style={{ color: 'var(--color-secondary)' }}>für Haar &amp; Nägel</span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-muted)',
            maxWidth: 560,
            margin: '0 auto 2.5rem',
            lineHeight: 1.8,
          }}>
            Friseur und Nagelstudio unter einem Dach in Hauenstein – mit modernem Styling
            und professioneller Nagelkunst. Alles aus einer Hand.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#termin"
              className="btn-primary"
              style={{ fontSize: '1.05rem', padding: '0.85rem 2.25rem' }}
            >
              Termin online buchen
            </a>
            <a
              href="/leistungen"
              style={{
                display: 'inline-block',
                background: 'transparent',
                color: 'var(--color-text)',
                padding: '0.85rem 2.25rem',
                borderRadius: 4,
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                fontSize: '1.05rem',
                border: '2px solid var(--color-primary)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              Leistungen ansehen
            </a>
          </div>
        </div>
      </section>

      {/* USP-Leiste */}
      <section style={{
        background: 'white',
        borderTop: '1px solid rgba(201,149,106,0.2)',
        borderBottom: '1px solid rgba(201,149,106,0.2)',
        padding: '1.75rem 1.5rem',
      }}>
        <div style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '2rem',
          textAlign: 'center',
        }}>
          {[
            { title: 'Online-Terminbuchung', desc: 'Bequem 24/7 buchen' },
            { title: 'Friseur + Nagelstudio', desc: 'Alles unter einem Dach' },
            { title: 'In Hauenstein vor Ort', desc: 'Ihr lokaler Kombi-Salon' },
          ].map((usp, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1rem',
                color: 'var(--color-text)',
              }}>{usp.title}</div>
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                color: 'var(--color-text-muted)',
              }}>{usp.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Mood-Board Section */}
      <section style={{
        background: 'var(--color-bg)',
        padding: '6rem 1.5rem',
        overflow: 'hidden',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-secondary)',
              marginBottom: '0.75rem',
            }}>Inspiration</div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3.25rem)',
              color: 'var(--color-text)',
              marginBottom: '1rem',
              fontWeight: 700,
            }}>
              Schönheit erleben
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1.05rem',
              color: 'var(--color-text-muted)',
              maxWidth: 500,
              margin: '0 auto',
              lineHeight: 1.8,
            }}>
              Entdecken Sie unsere Welt aus Haar und Nagel – kuratiert, inszeniert, inspirierend.
            </p>
          </div>

          {/* Mood-Board Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: 'repeat(4, 80px)',
            gap: '12px',
          }}>
            {/* Row 1 */}
            <div style={{
              gridColumn: '1 / 4',
              gridRow: '1 / 3',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80"
                alt="Salon Atmosphere"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{
              gridColumn: '4 / 8',
              gridRow: '1 / 2',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                alt="Haarstyling"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{
              gridColumn: '8 / 13',
              gridRow: '1 / 3',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80"
                alt="Nageldesign"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Row 2 */}
            <div style={{
              gridColumn: '4 / 8',
              gridRow: '2 / 4',
              borderRadius: 8,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #C9956A, #B5738A)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
              textAlign: 'center',
            }}>
              <div>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  color: 'white',
                  fontWeight: 700,
                  marginBottom: '0.5rem',
                }}>Hair &amp; Nails</div>
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.85)',
                  fontStyle: 'italic',
                }}>Hauenstein</div>
              </div>
            </div>
            {/* Row 3 */}
            <div style={{
              gridColumn: '1 / 5',
              gridRow: '3 / 5',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700&q=80"
                alt="Maniküre"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{
              gridColumn: '5 / 9',
              gridRow: '3 / 5',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700&q=80"
                alt="Beauty Styling"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{
              gridColumn: '9 / 13',
              gridRow: '3 / 5',
              borderRadius: 8,
              overflow: 'hidden',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=700&q=80"
                alt="Nagelkunst"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <a href="/galerie" style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'var(--color-secondary)',
              fontWeight: 600,
              textDecoration: 'none',
              borderBottom: '1px solid var(--color-secondary)',
              paddingBottom: '2px',
            }}>
              Mehr aus unserer Galerie →
            </a>
          </div>
        </div>
      </section>

      {/* Leistungs-Teaser */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-secondary)',
              marginBottom: '0.75rem',
            }}>Unser Angebot</div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
            }}>
              Alles aus einer Hand
            </h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}>
            {/* Friseur */}
            <div style={{
              borderRadius: 12,
              overflow: 'hidden',
              background: 'var(--color-bg)',
              boxShadow: '0 4px 24px rgba(42,31,26,0.06)',
            }}>
              <div style={{ height: 220, overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
                  alt="Friseur Services"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.75rem' }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem',
                  fontWeight: 700,
                }}>Friseur</h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                }}>
                  Haarschneiden, Waschen &amp; Föhnen, Farbe &amp; Strähnchen,
                  Hochsteckfrisuren, Herrenhaarschnitte.
                </p>
                <a href="/leistungen" style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}>
                  Mehr erfahren →
                </a>
              </div>
            </div>

            {/* Nagelstudio */}
            <div style={{
              borderRadius: 12,
              overflow: 'hidden',
              background: 'var(--color-bg)',
              boxShadow: '0 4px 24px rgba(42,31,26,0.06)',
            }}>
              <div style={{ height: 220, overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80"
                  alt="Nageldesign Services"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ padding: '1.75rem' }}>
                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.5rem',
                  color: 'var(--color-text)',
                  marginBottom: '0.75rem',
                  fontWeight: 700,
                }}>Nagelstudio</h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-muted)',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                }}>
                  Maniküre, Gel-Nägel, Nagelmodellage, Pediküre, Nail Art –
                  professionelles Nageldesign für jeden Anlass.
                </p>
                <a href="/leistungen" style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}>
                  Mehr erfahren →
                </a>
              </div>
            </div>

            {/* Online-Buchung CTA */}
            <div style={{
              borderRadius: 12,
              background: 'linear-gradient(135deg, #C9956A 0%, #B5738A 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '2.5rem',
              boxShadow: '0 4px 24px rgba(181,115,138,0.2)',
            }}>
              <div style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.6rem',
                color: 'white',
                fontWeight: 700,
                marginBottom: '1rem',
                lineHeight: 1.2,
              }}>
                Jetzt Termin buchen
              </div>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '1.75rem',
                lineHeight: 1.7,
              }}>
                Bequem online Termin vereinbaren – 24/7, ohne Anruf.
              </p>
              <a
                href="#termin"
                style={{
                  display: 'inline-block',
                  background: 'white',
                  color: 'var(--color-text)',
                  padding: '0.75rem 2.25rem',
                  borderRadius: 50,
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  fontFamily: 'var(--font-body)',
                  textDecoration: 'none',
                }}
              >
                Termin sichern
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Termin-Banner */}
      <section id="termin" style={{
        background: 'linear-gradient(135deg, var(--color-text) 0%, #3D2E1E 100%)',
        padding: '5rem 1.5rem',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: 'var(--color-primary)',
            marginBottom: '1rem',
          }}>Jetzt buchen</div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: 'white',
            marginBottom: '1.25rem',
            fontWeight: 700,
          }}>
            Termin für Ihr neues Styling
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.05rem',
            color: 'rgba(255,255,255,0.75)',
            marginBottom: '2.5rem',
            lineHeight: 1.8,
          }}>
            Ob Haar oder Nägel – bei uns sind Sie in den besten Händen.
            Buchen Sie jetzt bequem online.
          </p>
          <div style={{
            background: 'rgba(201,149,106,0.15)',
            border: '1px solid rgba(201,149,106,0.3)',
            borderRadius: 12,
            padding: '1.5rem 2rem',
          }}>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.7,
            }}>
              📞 Telefonische Terminvereinbarung:<br />
              <strong style={{ color: 'var(--color-primary)', fontSize: '1.1rem' }}>
                Kontaktdaten werden noch ergänzt
              </strong>
              <br />
              <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>
                (S1b muss Kontaktdaten telefonisch beschaffen)
              </span>
            </p>
          </div>
          <a
            href="/kontakt"
            style={{
              display: 'inline-block',
              marginTop: '1.5rem',
              background: 'var(--color-primary)',
              color: 'white',
              padding: '0.85rem 2.5rem',
              borderRadius: 4,
              fontFamily: 'var(--font-body)',
              fontWeight: 700,
              fontSize: '1rem',
              textDecoration: 'none',
            }}
          >
            Zur Kontakt-Seite
          </a>
        </div>
      </section>

      {/* Galerie-Teaser */}
      <section className="section-padding" style={{ background: 'var(--color-bg)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-secondary)',
              marginBottom: '0.75rem',
            }}>Galerie</div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
            }}>
              Unsere Arbeit
            </h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 200px)',
            gap: '12px',
          }}>
            {[
              { src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', alt: 'Haarstyling' },
              { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', alt: 'Nageldesign' },
              { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80', alt: 'Salon' },
              { src: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80', alt: 'Maniküre' },
              { src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80', alt: 'Nagelkunst' },
              { src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', alt: 'Beauty' },
            ].map((img, i) => (
              <div key={i} style={{
                borderRadius: 8,
                overflow: 'hidden',
              }}>
                <img
                  src={img.src}
                  alt={img.alt}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a href="/galerie" className="btn-secondary" style={{ borderRadius: 4 }}>
              Galerie vollständig ansehen
            </a>
          </div>
        </div>
      </section>

      {/* Standort */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}>
            <div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                color: 'var(--color-text)',
                marginBottom: '1.5rem',
                fontWeight: 700,
              }}>
                Kommen Sie vorbei
              </h2>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}>
                Wir freuen uns auf Sie in der Hauptstraße 5 in Hauenstein –
                Ihrem Kombi-Salon für Haar und Nägel in der Südwestpfalz.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="/kontakt" className="btn-primary">Anfahrt &amp; Kontakt</a>
              </div>
            </div>
            <div>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.880%2C49.170%2C7.940%2C49.210&layer=mapnik&marker=49.190%2C7.910"
                width="100%"
                height="350"
                style={{ borderRadius: 12, border: 'none' }}
                loading="lazy"
                title="Standort Hair and Nails Hauenstein"
              />
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                color: 'var(--color-text-muted)',
                marginTop: '0.75rem',
                textAlign: 'center',
              }}>
                Hauptstraße 5, 76846 Hauenstein
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

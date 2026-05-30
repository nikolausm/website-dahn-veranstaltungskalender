export const metadata = { title: 'Impressum – Hair and Nails Hauenstein' }

export default function Impressum() {
  return (
    <main className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container" style={{ maxWidth: 700 }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          marginBottom: '2rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Impressum</h1>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Angaben gemäß § 5 TMG</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Hair and Nails Hauenstein<br />
          Hauptstraße 5<br />
          76846 Hauenstein (Pfalz)
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Kontakt</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Telefon: Kontaktdaten werden ergänzt<br />
          E-Mail: Kontaktdaten werden ergänzt
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Inhaber Hair and Nails Hauenstein<br />
          Hauptstraße 5<br />
          76846 Hauenstein
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Haftungsausschluss</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.
          Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
        </p>

        <div style={{ marginTop: '3rem' }}>
          <a href="/" style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-primary)',
            textDecoration: 'none',
            fontWeight: 600,
          }}>← Zurück zur Startseite</a>
        </div>
      </div>
    </main>
  )
}

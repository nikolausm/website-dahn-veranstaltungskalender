export const metadata = { title: 'Datenschutz – Hair and Nails Hauenstein' }

export default function Datenschutz() {
  return (
    <main className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container" style={{ maxWidth: 700 }}>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          marginBottom: '2rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>Datenschutzerklärung</h1>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>1. Datenschutz auf einen Blick</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert,
          wenn Sie diese Website besuchen.
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>2. Verantwortliche Stelle</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Hair and Nails Hauenstein<br />
          Hauptstraße 5<br />
          76846 Hauenstein<br />
          Kontaktdaten werden ergänzt
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>3. Datenerfassung auf dieser Website</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Diese Website verwendet keine Tracking-Cookies und sammelt keine personenbezogenen Daten ohne Ihre Einwilligung.
          Beim Besuch werden Server-Logfiles erstellt, die Ihre IP-Adresse, den Browsertyp und die aufgerufene Seite enthalten.
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1.25rem',
          marginTop: '1.5rem',
          marginBottom: '0.5rem',
          color: 'var(--color-text)',
          fontWeight: 700,
        }}>4. Ihre Rechte</h2>
        <p style={{
          fontFamily: 'var(--font-body)',
          color: 'var(--color-text-muted)',
          lineHeight: 1.8,
        }}>
          Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung
          Ihrer personenbezogenen Daten. Bitte kontaktieren Sie uns unter der oben genannten Adresse.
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

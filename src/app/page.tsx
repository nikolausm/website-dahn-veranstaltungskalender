import CalendarView from '@/components/CalendarView'
import SubscribeBox from '@/components/SubscribeBox'
import { ORGANIZERS } from '@/lib/organizers'

export default function Home() {
  // Legende ohne den internen "Sonstige"-Eintrag.
  const legend = ORGANIZERS.filter((o) => o.abbr !== 'SONST')

  return (
    <main>
      {/* Hero */}
      <section
        style={{
          background: 'linear-gradient(160deg, #F5EDE8 0%, #E8D5CE 60%, #D4B8B8 100%)',
          padding: '3.5rem 1.5rem 2.5rem',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              color: 'var(--color-text)',
              fontWeight: 700,
              lineHeight: 1.1,
              marginBottom: '1rem',
            }}
          >
            Veranstaltungen im Dahner Felsenland
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'var(--color-text-muted)',
              maxWidth: 600,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Alle Termine der Dahner Vereine auf einen Blick. Stöbere im Kalender,
            teile einzelne Events oder abonniere den ganzen Kalender.
          </p>
        </div>
      </section>

      {/* Kalender */}
      <section style={{ padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <CalendarView />
        </div>
      </section>

      {/* Abo + Legende */}
      <section style={{ padding: '0 1.5rem 2rem' }}>
        <div
          style={{
            maxWidth: 1100,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          <SubscribeBox />

          <div
            style={{
              background: 'white',
              border: '1px solid rgba(201,149,106,0.25)',
              borderRadius: 12,
              padding: '1.5rem',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                fontWeight: 700,
                color: 'var(--color-text)',
                marginBottom: '1rem',
              }}
            >
              Vereine &amp; Veranstalter
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                gap: '0.4rem 1rem',
              }}
            >
              {legend.map((o) => (
                <div key={o.abbr} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: o.color,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    <strong style={{ color: 'var(--color-text)' }}>{o.abbr}</strong> – {o.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

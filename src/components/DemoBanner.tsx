'use client';
import { useEffect, useState } from 'react';

export function DemoBanner({ siteName, purchaseRef }: { siteName: string; purchaseRef?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.location.hostname.startsWith('preview-')) return;

    fetch(`https://api.minicon.eu/api/sites/${siteName}/status`)
      .then(r => r.json())
      .then(data => {
        if (!data.paid && !data.exemptFromBanner) setShow(true);
      })
      .catch(() => {});
  }, [siteName]);

  if (!show) return null;

  const host = typeof window !== 'undefined' ? window.location.hostname : `${siteName}.minicon.eu`;
  const singleRef = host;
  const groupRef = purchaseRef;

  const linkStyle = {
    padding: '4px 12px',
    borderRadius: 6,
    fontWeight: 700 as const,
    textDecoration: 'none' as const,
    whiteSpace: 'nowrap' as const,
  };

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: '#f59e0b', color: '#000', padding: '10px 16px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexWrap: 'wrap', gap: 10, fontSize: 14, fontWeight: 500,
      borderTop: '1px solid rgba(0,0,0,0.1)',
      boxShadow: '0 -2px 8px rgba(0,0,0,0.1)',
    }}>
      <span>{'\u{1F6A7}'} Demo-Website {'\u00B7'} Noch nicht aktiviert</span>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <a
          href={`https://webseiten.minicon.eu/?ref=${singleRef}`}
          style={{ ...linkStyle, background: '#000', color: '#f59e0b' }}
        >
          {`Jetzt f\u00FCr \u20AC200 kaufen \u2192`}
        </a>
        {groupRef && (
          <a
            href={`https://webseiten.minicon.eu/?ref=${groupRef}`}
            style={{ ...linkStyle, background: '#7c3aed', color: '#fff' }}
          >
            {`Alle 3 Seiten f\u00FCr \u20AC500 \u2192`}
          </a>
        )}
      </div>
    </div>
  );
}

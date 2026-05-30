'use client';
import { useEffect, useState } from 'react';

export function PreviewBanner({ siteName }: { siteName: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(window.location.hostname.startsWith('preview-'));
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: '#6366f1', color: '#fff', padding: '10px 16px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 12, fontSize: 14, fontWeight: 500
    }}>
      <span>👁 Vorschau-Ansicht</span>
      <a
        href={`https://${siteName}.minicon.eu`}
        style={{
          background: '#fff', color: '#6366f1', padding: '4px 12px',
          borderRadius: 6, fontWeight: 700, textDecoration: 'none'
        }}
      >
        Zur Live-Website →
      </a>
    </div>
  );
}

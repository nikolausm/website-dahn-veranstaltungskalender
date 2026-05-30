import AdminApp from '@/components/admin/AdminApp'

export const metadata = {
  title: 'Admin – Veranstaltungskalender Dahn',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return (
    <main style={{ padding: '2.5rem 1.5rem', minHeight: '70vh' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <AdminApp />
      </div>
    </main>
  )
}

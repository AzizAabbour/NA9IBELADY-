import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';

export function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        showSidebarToggle
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />
      <div style={{ flex: 1, display: 'flex' }}>
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main
          style={{
            flex: 1,
            padding: 'var(--space-6)',
            maxWidth: '100%',
            overflowX: 'hidden',
          }}
        >
          <div style={{ maxWidth: 1160, margin: '0 auto' }}>{children}</div>
        </main>
      </div>
    </div>
  );
}

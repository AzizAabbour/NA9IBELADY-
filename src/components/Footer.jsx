import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        padding: 'var(--space-10) 0 var(--space-6)',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-8)',
            marginBottom: 'var(--space-8)',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-2)',
                fontWeight: 700,
                fontSize: '1.125rem',
                color: 'var(--color-primary)',
                marginBottom: 'var(--space-3)',
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-primary)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                }}
              >
                N9
              </span>
              <span>NA9IBELADY</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', maxWidth: 280 }}>
              Empowering citizens to report, track, and resolve urban infrastructure issues collaboratively.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-3)' }}>
              Platform
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              <li><Link to="/explore">Explore Reports</Link></li>
              <li><Link to="/map">Interactive City Map</Link></li>
              <li><Link to="/report">Report a Problem</Link></li>
              <li><Link to="/dashboard">Citizen Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 'var(--space-3)' }}>
              Governance
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
              <li><Link to="/my-reports">My Submitted Reports</Link></li>
              <li><Link to="/admin">Municipal Admin Console</Link></li>
              <li><span>Casablanca Pilot Program</span></li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 'var(--space-5)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 'var(--space-3)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
          }}
        >
          <span>© {new Date().getFullYear()} NA9IBELADY Civic Technology.</span>
          <span>Built for cleaner, safer cities.</span>
        </div>
      </div>
    </footer>
  );
}

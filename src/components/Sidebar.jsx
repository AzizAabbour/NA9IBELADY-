import { NavLink } from 'react-router-dom';
import {
  DashboardIcon,
  PlusCircledIcon,
  MagnifyingGlassIcon,
  GlobeIcon,
  FileTextIcon,
  GearIcon,
} from '@radix-ui/react-icons';
import { useAuth } from '../hooks';

export function Sidebar({ isOpen, onClose }) {
  const { isAdmin, user } = useAuth();

  const items = [
    { to: '/dashboard', label: 'Overview', icon: DashboardIcon },
    { to: '/report', label: 'Report a Problem', icon: PlusCircledIcon },
    { to: '/explore', label: 'Explore Reports', icon: MagnifyingGlassIcon },
    { to: '/map', label: 'Interactive Map', icon: GlobeIcon },
    { to: '/my-reports', label: 'My Reports', icon: FileTextIcon },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin Console', icon: GearIcon }] : []),
  ];

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.4)',
            zIndex: 40,
          }}
          className="sidebar-backdrop"
        />
      )}

      <aside
        className={`app-sidebar ${isOpen ? 'open' : ''}`}
        style={{
          width: 'var(--sidebar-width)',
          backgroundColor: 'var(--color-surface)',
          borderRight: '1px solid var(--color-border)',
          padding: 'var(--space-5) var(--space-3)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <nav aria-label="Dashboard navigation" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                })}
              >
                <Icon width={17} height={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {user && (
          <div
            style={{
              padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-surface-alt)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--color-primary)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8125rem',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {user.avatar}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user.name}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>
                {user.role} • {user.city}
              </p>
            </div>
          </div>
        )}
      </aside>

      <style>{`
        .sidebar-backdrop { display: none; }
        @media (max-width: 900px) {
          .sidebar-backdrop { display: block; }
          .app-sidebar {
            position: fixed;
            top: var(--navbar-height);
            bottom: 0;
            left: 0;
            z-index: 45;
            transform: translateX(-100%);
            transition: transform var(--transition-base);
          }
          .app-sidebar.open {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

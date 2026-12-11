import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  SunIcon,
  MoonIcon,
  HamburgerMenuIcon,
  Cross1Icon,
  PlusIcon,
  PersonIcon,
  GearIcon,
} from '@radix-ui/react-icons';
import { useTheme, useAuth, useToast } from '../hooks';

export function Navbar({ onToggleSidebar, showSidebarToggle = false }) {
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin, loginAs } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRoleSwitch = (role) => {
    const switched = loginAs(role);
    addToast({
      title: `Switched to ${switched.role === 'admin' ? 'Admin' : 'Citizen'} Mode`,
      description: `Signed in as ${switched.name}`,
      type: 'info',
    });
    if (role === 'admin') {
      navigate('/admin');
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { to: '/explore', label: 'Explore Reports' },
    { to: '/map', label: 'City Map' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/my-reports', label: 'My Reports' },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: 'var(--navbar-height)',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          {showSidebarToggle && (
            <button
              type="button"
              className="btn-ghost mobile-only-btn"
              onClick={onToggleSidebar}
              aria-label="Toggle sidebar"
              style={{ padding: 6, borderRadius: 'var(--radius-md)' }}
            >
              <HamburgerMenuIcon width={20} height={20} />
            </button>
          )}

          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              fontWeight: 700,
              fontSize: '1.125rem',
              letterSpacing: '-0.02em',
              color: 'var(--color-primary)',
            }}
          >
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-primary)',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.875rem',
                fontWeight: 700,
              }}
            >
              N9
            </span>
            <span>NA9IBELADY</span>
          </Link>
        </div>

        <nav
          className="desktop-nav"
          aria-label="Primary navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                padding: '0.45rem 0.85rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
                transition: 'all var(--transition-fast)',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon width={17} height={17} /> : <SunIcon width={17} height={17} />}
          </button>

          <button
            type="button"
            className="btn btn-outline btn-sm desktop-only-flex"
            onClick={() => handleRoleSwitch(isAdmin ? 'citizen' : 'admin')}
            title="Switch demo account role"
          >
            {isAdmin ? <GearIcon width={14} height={14} /> : <PersonIcon width={14} height={14} />}
            <span>{user ? (isAdmin ? 'Admin Demo' : 'Citizen Demo') : 'Sign In'}</span>
          </button>

          <Link to="/report" className="btn btn-primary btn-sm">
            <PlusIcon width={15} height={15} />
            <span>Report Issue</span>
          </Link>

          <button
            type="button"
            className="btn-ghost mobile-nav-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            style={{ padding: 6, borderRadius: 'var(--radius-md)' }}
          >
            {mobileMenuOpen ? <Cross1Icon width={20} height={20} /> : <HamburgerMenuIcon width={20} height={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 'var(--navbar-height)',
            left: 0,
            right: 0,
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            padding: 'var(--space-4)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-2)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 49,
          }}
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              style={({ isActive }) => ({
                padding: '0.65rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
              })}
            >
              {link.label}
            </NavLink>
          ))}
          <div
            style={{
              paddingTop: 'var(--space-3)',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              gap: 'var(--space-2)',
            }}
          >
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ flex: 1 }}
              onClick={() => handleRoleSwitch(isAdmin ? 'citizen' : 'admin')}
            >
              Switch to {isAdmin ? 'Citizen' : 'Admin'} Demo
            </button>
          </div>
        </div>
      )}

      <style>{`
        .mobile-nav-toggle, .mobile-only-btn { display: none; }
        .desktop-only-flex { display: inline-flex; }
        @media (max-width: 900px) {
          .desktop-nav, .desktop-only-flex { display: none !important; }
          .mobile-nav-toggle, .mobile-only-btn { display: inline-flex; }
        }
      `}</style>
    </header>
  );
}

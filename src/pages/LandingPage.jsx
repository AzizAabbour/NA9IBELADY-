import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  CheckCircledIcon,
  SewingPinIcon,
  CameraIcon,
  UpdateIcon,
  ArrowRightIcon,
} from '@radix-ui/react-icons';
import { MainLayout } from '../layouts/MainLayout';
import { CATEGORIES } from '../constants/categories';
import { useReports } from '../hooks';
import { ReportCard } from '../components/ReportCard';

export function LandingPage() {
  const { reports } = useReports();
  const recentReports = reports.slice(0, 3);
  const resolvedCount = reports.filter((r) => r.status === 'resolved').length;

  return (
    <MainLayout>
      {/* Hero Section */}
      <section
        style={{
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-16) 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-10)',
            alignItems: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span
              className="badge"
              style={{
                backgroundColor: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                marginBottom: 'var(--space-4)',
              }}
            >
              Civic Technology • Casablanca
            </span>
            <h1
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.85rem)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: 'var(--color-text)',
                marginBottom: 'var(--space-4)',
              }}
            >
              Together, Let&apos;s Build Better Cities.
            </h1>
            <p
              style={{
                fontSize: '1.0625rem',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-6)',
                maxWidth: 520,
              }}
            >
              NA9IBELADY connects citizens with municipal teams to report potholes,
              waste, broken streetlights, and infrastructure issues—with full
              transparency from submission to resolution.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              <Link to="/report" className="btn btn-primary btn-lg">
                <PlusIcon width={18} height={18} />
                <span>Report a Problem</span>
              </Link>
              <Link to="/explore" className="btn btn-outline btn-lg">
                <MagnifyingGlassIcon width={18} height={18} />
                <span>Explore Reports</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            style={{
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-border)',
              height: 360,
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80"
              alt="Modern city skyline and urban infrastructure"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>
        </div>
      </section>

      {/* Key Platform Statistics */}
      <section style={{ padding: 'var(--space-10) 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          {[
            { label: 'Total Reports Logged', value: reports.length },
            { label: 'Issues Resolved', value: resolvedCount },
            { label: 'Active Neighborhoods', value: '16+' },
            { label: 'Avg. Response Time', value: '24h' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card"
              style={{ padding: 'var(--space-5)', textAlign: 'center' }}
            >
              <p
                style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                  lineHeight: 1.2,
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  marginTop: 'var(--space-1)',
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Problem Categories */}
      <section style={{ padding: 'var(--space-8) 0' }}>
        <div className="container">
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              Popular Problem Categories
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
              Select a category to report or browse ongoing municipal work.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'var(--space-4)',
            }}
          >
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.id}`}
                className="card card-hover"
                style={{
                  padding: 'var(--space-5)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-2)',
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: cat.color,
                  }}
                />
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{cat.label}</h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Reported Issues */}
      <section style={{ padding: 'var(--space-10) 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-3)',
              marginBottom: 'var(--space-6)',
            }}
          >
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                Recently Reported Issues
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
                Live updates from citizens across Casablanca.
              </p>
            </div>
            <Link to="/explore" className="btn btn-outline btn-sm">
              <span>View All Reports</span>
              <ArrowRightIcon width={14} height={14} />
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-5)',
            }}
          >
            {recentReports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{
          backgroundColor: 'var(--color-surface)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          padding: 'var(--space-12) 0',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>How It Works</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
              Three simple steps to make your neighborhood safer and cleaner.
            </p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            {[
              {
                icon: CameraIcon,
                title: '1. Capture & Describe',
                desc: 'Take a photo of the urban issue and provide a clear description.',
              },
              {
                icon: SewingPinIcon,
                title: '2. Pin on the Map',
                desc: 'Select the exact street location on the interactive Casablanca map.',
              },
              {
                icon: UpdateIcon,
                title: '3. Track Resolution',
                desc: 'Follow real-time status updates until municipal teams resolve it.',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="card"
                  style={{ padding: 'var(--space-6)', textAlign: 'center' }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--color-primary-light)',
                      color: 'var(--color-primary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 'var(--space-3)',
                    }}
                  >
                    <Icon width={20} height={20} />
                  </div>
                  <h3 style={{ fontSize: '1.03125rem', fontWeight: 600, marginBottom: 6 }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section style={{ padding: 'var(--space-12) 0' }}>
        <div className="container">
          <div
            className="card"
            style={{
              padding: 'var(--space-8)',
              backgroundColor: 'var(--color-primary)',
              color: '#FFFFFF',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-6)',
            }}
          >
            <div style={{ maxWidth: 560 }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  opacity: 0.9,
                  marginBottom: 'var(--space-2)',
                }}
              >
                <CheckCircledIcon width={16} height={16} />
                <span>Community Impact</span>
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 8 }}>
                Ready to improve your neighborhood?
              </h2>
              <p style={{ fontSize: '0.9375rem', opacity: 0.88 }}>
                Join thousands of citizens actively contributing to cleaner streets,
                safer crossings, and well-maintained public spaces.
              </p>
            </div>
            <Link
              to="/report"
              className="btn btn-lg"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#173B57',
                fontWeight: 600,
              }}
            >
              Submit a Report Now
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

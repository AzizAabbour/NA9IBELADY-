import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  CalendarIcon,
  SewingPinIcon,
  PersonIcon,
} from '@radix-ui/react-icons';
import { MainLayout } from '../layouts/MainLayout';
import { StatusBadge } from '../components/StatusBadge';
import { CategoryBadge } from '../components/CategoryBadge';
import { MapView } from '../components/MapView';
import { ReportCard } from '../components/ReportCard';
import { EmptyState } from '../components/EmptyState';
import { useReports } from '../hooks';
import { formatDate } from '../utils/dateUtils';

export function ReportDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { reports, getReportById } = useReports();

  const report = getReportById(id);

  if (!report) {
    return (
      <MainLayout>
        <div className="container" style={{ padding: 'var(--space-12) var(--space-6)' }}>
          <EmptyState
            title="Report Not Found"
            description={`No report with ID "${id}" exists in our records.`}
            action={
              <Link to="/explore" className="btn btn-primary btn-sm">
                Back to Explore Reports
              </Link>
            }
          />
        </div>
      </MainLayout>
    );
  }

  const relatedReports = reports
    .filter((r) => r.id !== report.id && r.category === report.category)
    .slice(0, 3);

  return (
    <MainLayout>
      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(-1)}
          style={{ marginBottom: 'var(--space-4)' }}
        >
          <ArrowLeftIcon width={15} height={15} />
          <span>Back</span>
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--space-6)',
            alignItems: 'start',
          }}
        >
          {/* Main Content */}
          <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }} className="details-main">
            <div className="card" style={{ padding: 'var(--space-6)' }}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 'var(--space-3)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                  <CategoryBadge category={report.category} />
                  <StatusBadge status={report.status} />
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {report.id}
                </span>
              </div>

              <h1
                style={{
                  fontSize: '1.625rem',
                  fontWeight: 700,
                  lineHeight: 1.25,
                  marginBottom: 'var(--space-4)',
                }}
              >
                {report.title}
              </h1>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-5)',
                  fontSize: '0.875rem',
                  color: 'var(--color-text-muted)',
                  marginBottom: 'var(--space-5)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <SewingPinIcon width={15} height={15} />
                  {report.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CalendarIcon width={15} height={15} />
                  {formatDate(report.date)}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <PersonIcon width={15} height={15} />
                  {report.authorName || 'Citizen'}
                </span>
              </div>

              {report.images && report.images.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      report.images.length === 1
                        ? '1fr'
                        : 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: 'var(--space-3)',
                    marginBottom: 'var(--space-5)',
                  }}
                >
                  {report.images.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${report.title} photo ${i + 1}`}
                      style={{
                        width: '100%',
                        maxHeight: 380,
                        objectFit: 'cover',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                      }}
                    />
                  ))}
                </div>
              )}

              <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-2)' }}>
                Description
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                {report.description}
              </p>
            </div>

            {report.coordinates && (
              <div className="card" style={{ padding: 'var(--space-5)' }}>
                <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-3)' }}>
                  Location on Map
                </h2>
                <MapView
                  reports={[report]}
                  center={report.coordinates}
                  zoom={15}
                  height={280}
                />
              </div>
            )}
          </div>

          {/* Sidebar Timeline */}
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
              Status Timeline
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {(report.timeline || []).map((entry, idx) => (
                <div
                  key={idx}
                  style={{
                    paddingLeft: 'var(--space-4)',
                    borderLeft: '2px solid var(--color-secondary)',
                  }}
                >
                  <div style={{ marginBottom: 4 }}>
                    <StatusBadge status={entry.status} />
                  </div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 500, marginTop: 4 }}>
                    {entry.note}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                    {entry.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Reports */}
        {relatedReports.length > 0 && (
          <div style={{ marginTop: 'var(--space-10)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
              Related Reports
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: 'var(--space-5)',
              }}
            >
              {relatedReports.map((rel) => (
                <ReportCard key={rel.id} report={rel} />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .details-main { grid-column: span 1 !important; }
        }
      `}</style>
    </MainLayout>
  );
}

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SewingPinIcon } from '@radix-ui/react-icons';
import { MainLayout } from '../layouts/MainLayout';
import { MapView } from '../components/MapView';
import { StatusBadge } from '../components/StatusBadge';
import { CategoryBadge } from '../components/CategoryBadge';
import { FilterPanel } from '../components/FilterPanel';
import { CASABLANCA_CENTER } from '../data/mockReports';
import { useReports } from '../hooks';

export function InteractiveMapPage() {
  const { reports } = useReports();
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      const matchCat = category === 'all' || r.category === category;
      const matchStatus = status === 'all' || r.status === status;
      return matchCat && matchStatus;
    });
  }, [reports, category, status]);

  const mapCenter = selectedReport?.coordinates || CASABLANCA_CENTER;
  const mapZoom = selectedReport ? 15 : 13;

  return (
    <MainLayout>
      <div className="container" style={{ padding: 'var(--space-6)' }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Interactive City Map</h1>
            <p className="page-subtitle">
              Casablanca live issue map — click any marker or list item to inspect.
            </p>
          </div>
          <FilterPanel
            category={category}
            onCategoryChange={setCategory}
            status={status}
            onStatusChange={setStatus}
            onReset={() => {
              setCategory('all');
              setStatus('all');
              setSelectedReport(null);
            }}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--space-5)',
            alignItems: 'start',
          }}
        >
          <div style={{ gridColumn: 'span 2' }} className="map-main-col">
            <MapView
              reports={filteredReports}
              center={mapCenter}
              zoom={mapZoom}
              height={540}
              activeReportId={selectedReport?.id}
              onSelectReport={setSelectedReport}
            />
          </div>

          <div
            className="card"
            style={{
              padding: 'var(--space-4)',
              maxHeight: 540,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)',
            }}
          >
            <h2 style={{ fontSize: '1rem', fontWeight: 600 }}>
              Reports ({filteredReports.length})
            </h2>
            {filteredReports.map((report) => {
              const isSelected = selectedReport?.id === report.id;
              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedReport(report)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedReport(report);
                  }}
                  style={{
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${
                      isSelected ? 'var(--color-secondary)' : 'var(--color-border)'
                    }`,
                    backgroundColor: isSelected
                      ? 'var(--color-secondary-light)'
                      : 'var(--color-surface-alt)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <CategoryBadge category={report.category} />
                    <StatusBadge status={report.status} />
                  </div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{report.title}</p>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--color-text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <SewingPinIcon width={12} height={12} />
                    {report.location}
                  </p>
                  <Link
                    to={`/reports/${report.id}`}
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--color-secondary)',
                      marginTop: 2,
                    }}
                  >
                    Open Full Details →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .map-main-col { grid-column: span 1 !important; }
        }
      `}</style>
    </MainLayout>
  );
}

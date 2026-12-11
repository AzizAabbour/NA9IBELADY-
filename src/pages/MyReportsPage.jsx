import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusIcon, TrashIcon, EyeOpenIcon } from '@radix-ui/react-icons';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { StatusBadge } from '../components/StatusBadge';
import { CategoryBadge } from '../components/CategoryBadge';
import { EmptyState } from '../components/EmptyState';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { useAuth, useReports, useToast } from '../hooks';
import { formatDate } from '../utils/dateUtils';

export function MyReportsPage() {
  const { user } = useAuth();
  const { reports, deleteReport } = useReports();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const myReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports.filter((r) => {
      const isMine = r.userId === (user?.id || 'user-citizen-1');
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      const matchesCat = category === 'all' || r.category === category;
      const matchesStatus = status === 'all' || r.status === status;
      return isMine && matchesQuery && matchesCat && matchesStatus;
    });
  }, [reports, user, search, category, status]);

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteReport(deleteTarget.id);
    addToast({
      title: 'Report Deleted',
      description: `Report ${deleteTarget.id} has been removed.`,
      type: 'info',
    });
    setDeleteTarget(null);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Reports</h1>
          <p className="page-subtitle">
            Track and manage the civic issues you have submitted.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          <PlusIcon width={16} height={16} />
          <span>New Report</span>
        </Link>
      </div>

      <div
        className="card"
        style={{
          padding: 'var(--space-4)',
          marginBottom: 'var(--space-5)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-3)',
          alignItems: 'center',
        }}
      >
        <SearchBar value={search} onChange={setSearch} />
        <FilterPanel
          category={category}
          onCategoryChange={setCategory}
          status={status}
          onStatusChange={setStatus}
          onReset={() => {
            setCategory('all');
            setStatus('all');
            setSearch('');
          }}
        />
      </div>

      {myReports.length === 0 ? (
        <EmptyState
          title="No reports found"
          description="You haven't submitted any reports matching these filters yet."
          action={
            <Link to="/report" className="btn btn-primary btn-sm">
              Submit Your First Report
            </Link>
          }
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {myReports.map((report) => (
            <div
              key={report.id}
              className="card"
              style={{
                padding: 'var(--space-4) var(--space-5)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--space-4)',
              }}
            >
              <div style={{ flex: 1, minWidth: 240 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {report.id}
                  </span>
                  <CategoryBadge category={report.category} />
                  <StatusBadge status={report.status} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                  <Link to={`/reports/${report.id}`}>{report.title}</Link>
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
                  {report.location} • {formatDate(report.date)}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Link
                  to={`/reports/${report.id}`}
                  className="btn btn-outline btn-sm"
                >
                  <EyeOpenIcon width={14} height={14} />
                  <span>View</span>
                </Link>
                {report.status === 'pending' && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--color-danger)' }}
                    onClick={() => setDeleteTarget(report)}
                    aria-label={`Delete ${report.id}`}
                  >
                    <TrashIcon width={15} height={15} />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Report"
        description={`Are you sure you want to delete report ${deleteTarget?.id}? This action cannot be undone.`}
        confirmLabel="Delete Report"
        onConfirm={handleConfirmDelete}
      />
    </DashboardLayout>
  );
}

import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { DashboardIcon, RowsIcon, PlusIcon } from '@radix-ui/react-icons';
import { MainLayout } from '../layouts/MainLayout';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { ReportCard } from '../components/ReportCard';
import { EmptyState } from '../components/EmptyState';
import { useReports } from '../hooks';

export function ExploreReportsPage() {
  const { reports } = useReports();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports
      .filter((r) => {
        const matchesQuery =
          !q ||
          r.title.toLowerCase().includes(q) ||
          r.location.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q);
        const matchesCategory = category === 'all' || r.category === category;
        const matchesStatus = status === 'all' || r.status === status;
        return matchesQuery && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
      });
  }, [reports, search, category, status, sortBy]);

  return (
    <MainLayout>
      <div className="container" style={{ padding: 'var(--space-8) var(--space-6)' }}>
        <div className="page-header">
          <div>
            <h1 className="page-title">Explore Reports</h1>
            <p className="page-subtitle">
              Browse {filteredReports.length} civic reports across Casablanca.
            </p>
          </div>
          <Link to="/report" className="btn btn-primary">
            <PlusIcon width={16} height={16} />
            <span>Report a Problem</span>
          </Link>
        </div>

        {/* Search & Filters */}
        <div
          className="card"
          style={{
            padding: 'var(--space-4)',
            marginBottom: 'var(--space-6)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <SearchBar value={search} onChange={setSearch} />
          <FilterPanel
            category={category}
            onCategoryChange={setCategory}
            status={status}
            onStatusChange={setStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={() => {
              setCategory('all');
              setStatus('all');
              setSearch('');
            }}
          />
          <div style={{ display: 'flex', gap: 4 }}>
            <button
              type="button"
              className={`btn btn-sm ${
                viewMode === 'grid' ? 'btn-primary' : 'btn-outline'
              }`}
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
            >
              <DashboardIcon width={15} height={15} />
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                viewMode === 'list' ? 'btn-primary' : 'btn-outline'
              }`}
              onClick={() => setViewMode('list')}
              aria-label="List view"
            >
              <RowsIcon width={15} height={15} />
            </button>
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <EmptyState
            title="No matching reports"
            description="Try clearing your search or selecting a different category."
            action={
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                  setStatus('all');
                }}
              >
                Reset All Filters
              </button>
            }
          />
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                viewMode === 'grid'
                  ? 'repeat(auto-fill, minmax(310px, 1fr))'
                  : '1fr',
              gap: 'var(--space-5)',
            }}
          >
            {filteredReports.map((report) => (
              <ReportCard key={report.id} report={report} layout={viewMode} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

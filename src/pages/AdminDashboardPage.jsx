import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileTextIcon,
  ClockIcon,
  UpdateIcon,
  CheckCircledIcon,
  TrashIcon,
} from '@radix-ui/react-icons';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatisticsCard } from '../components/StatisticsCard';
import { SearchBar } from '../components/SearchBar';
import { FilterPanel } from '../components/FilterPanel';
import { CategoryBadge } from '../components/CategoryBadge';
import { ConfirmationDialog } from '../components/ConfirmationDialog';
import { CATEGORIES } from '../constants/categories';
import { STATUSES } from '../constants/statuses';
import { useReports, useToast } from '../hooks';
import { formatDate, getMonthLabel } from '../utils/dateUtils';

export function AdminDashboardPage() {
  const { reports, updateReportStatus, deleteReport } = useReports();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const total = reports.length;
  const pending = reports.filter((r) => r.status === 'pending').length;
  const inProgress = reports.filter((r) => r.status === 'in-progress').length;
  const resolved = reports.filter((r) => r.status === 'resolved').length;

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reports.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      const matchesCat = category === 'all' || r.category === category;
      const matchesStatus = status === 'all' || r.status === status;
      return matchesQuery && matchesCat && matchesStatus;
    });
  }, [reports, search, category, status]);

  const categoryDistribution = CATEGORIES.map((cat) => ({
    name: cat.label,
    value: reports.filter((r) => r.category === cat.id).length,
    color: cat.color,
  })).filter((d) => d.value > 0);

  const monthlyData = useMemo(() => {
    const map = {};
    reports.forEach((r) => {
      const m = getMonthLabel(r.date);
      map[m] = (map[m] || 0) + 1;
    });
    return Object.entries(map).map(([month, count]) => ({ month, count }));
  }, [reports]);

  const handleStatusChange = (id, newStatus) => {
    updateReportStatus(id, newStatus, `Status updated to ${newStatus} by Admin.`);
    addToast({
      title: 'Status Updated',
      description: `Report ${id} marked as ${newStatus}.`,
      type: 'success',
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteReport(deleteTarget.id);
    addToast({
      title: 'Report Removed',
      description: `Report ${deleteTarget.id} was deleted.`,
      type: 'info',
    });
    setDeleteTarget(null);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Console</h1>
          <p className="page-subtitle">
            Manage municipal reports, update resolution statuses, and monitor city analytics.
          </p>
        </div>
      </div>

      {/* Overview Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <StatisticsCard title="Total Reports" value={total} icon={FileTextIcon} />
        <StatisticsCard
          title="Pending"
          value={pending}
          icon={ClockIcon}
          accentColor="#D97706"
        />
        <StatisticsCard
          title="In Progress"
          value={inProgress}
          icon={UpdateIcon}
          accentColor="#2563EB"
        />
        <StatisticsCard
          title="Resolved"
          value={resolved}
          icon={CheckCircledIcon}
          accentColor="#16A34A"
        />
      </div>

      {/* Analytics Charts */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--space-5)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
            Category Distribution
          </h2>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ name, value }) => `${name.split(' ')[0]} (${value})`}
                >
                  {categoryDistribution.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
            Monthly Report Activity
          </h2>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#173B57"
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reports Management Table */}
      <div className="card" style={{ padding: 'var(--space-5)' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-3)',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 'var(--space-4)',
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

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.875rem',
              textAlign: 'left',
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: '1px solid var(--color-border)',
                  color: 'var(--color-text-muted)',
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                }}
              >
                <th style={{ padding: '0.75rem 0.5rem' }}>ID</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Issue</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Category</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Date</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  style={{ borderBottom: '1px solid var(--color-border)' }}
                >
                  <td
                    style={{
                      padding: '0.75rem 0.5rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Link
                      to={`/reports/${report.id}`}
                      style={{ color: 'var(--color-secondary)', fontWeight: 600 }}
                    >
                      {report.id}
                    </Link>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', minWidth: 200 }}>
                    <p style={{ fontWeight: 500 }}>{report.title}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                      {report.location}
                    </p>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <CategoryBadge category={report.category} />
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', whiteSpace: 'nowrap' }}>
                    {formatDate(report.date)}
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <select
                      className="form-select"
                      value={report.status}
                      onChange={(e) => handleStatusChange(report.id, e.target.value)}
                      aria-label={`Change status for ${report.id}`}
                      style={{
                        padding: '0.35rem 0.6rem',
                        fontSize: '0.8125rem',
                        width: 'auto',
                      }}
                    >
                      {STATUSES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ color: 'var(--color-danger)' }}
                      onClick={() => setDeleteTarget(report)}
                      aria-label={`Delete ${report.id}`}
                    >
                      <TrashIcon width={15} height={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Delete Report"
        description={`Are you sure you want to permanently remove report ${deleteTarget?.id}?`}
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
      />
    </DashboardLayout>
  );
}

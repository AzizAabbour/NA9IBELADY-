import { Link } from 'react-router-dom';
import {
  PlusIcon,
  FileTextIcon,
  ClockIcon,
  UpdateIcon,
  CheckCircledIcon,
} from '@radix-ui/react-icons';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatisticsCard } from '../components/StatisticsCard';
import { ReportCard } from '../components/ReportCard';
import { useAuth, useReports } from '../hooks';
import { CATEGORIES } from '../constants/categories';

export function DashboardPage() {
  const { user } = useAuth();
  const { reports } = useReports();

  const total = reports.length;
  const pending = reports.filter((r) => r.status === 'pending').length;
  const inProgress = reports.filter((r) => r.status === 'in-progress').length;
  const resolved = reports.filter((r) => r.status === 'resolved').length;

  const categoryData = CATEGORIES.map((cat) => ({
    name: cat.label.split(' ')[0],
    count: reports.filter((r) => r.category === cat.id).length,
  }));

  const latestReports = reports.slice(0, 3);

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {user ? user.name.split(' ')[0] : 'Citizen'}
          </h1>
          <p className="page-subtitle">
            Here is an overview of civic reports and resolution progress in Casablanca.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          <PlusIcon width={16} height={16} />
          <span>New Report</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <StatisticsCard
          title="Total Reports"
          value={total}
          subtitle="City-wide submissions"
          icon={FileTextIcon}
        />
        <StatisticsCard
          title="Pending"
          value={pending}
          subtitle="Awaiting review"
          icon={ClockIcon}
          accentColor="#D97706"
        />
        <StatisticsCard
          title="In Progress"
          value={inProgress}
          subtitle="Assigned to crews"
          icon={UpdateIcon}
          accentColor="#2563EB"
        />
        <StatisticsCard
          title="Resolved"
          value={resolved}
          subtitle="Completed issues"
          icon={CheckCircledIcon}
          accentColor="#16A34A"
        />
      </div>

      {/* Chart + Recent Activity */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 'var(--space-5)',
          marginBottom: 'var(--space-8)',
        }}
      >
        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h2 style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
            Reports by Category
          </h2>
          <div style={{ width: '100%', height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    borderRadius: 8,
                  }}
                />
                <Bar dataKey="count" fill="#3478A8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card" style={{ padding: 'var(--space-5)' }}>
          <h2 style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
            Recent Activity
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {reports.slice(0, 4).map((r) => (
              <Link
                key={r.id}
                to={`/reports/${r.id}`}
                style={{
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-surface-alt)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                }}
              >
                <div style={{ overflow: 'hidden' }}>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {r.title}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                    {r.location}
                  </p>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--color-secondary)',
                    flexShrink: 0,
                  }}
                >
                  {r.id}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Latest Reports */}
      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-4)',
          }}
        >
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Latest Reported Problems</h2>
          <Link to="/explore" className="btn btn-ghost btn-sm">
            View All →
          </Link>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 'var(--space-5)',
          }}
        >
          {latestReports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

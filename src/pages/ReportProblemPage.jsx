import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ReportForm } from '../components/ReportForm';
import { useAuth, useReports, useToast } from '../hooks';

export function ReportProblemPage() {
  const { addReport } = useReports();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    const created = addReport({
      ...formData,
      userId: user?.id || 'user-citizen-1',
      authorName: user?.name || 'Citizen User',
    });

    addToast({
      title: 'Report Submitted Successfully',
      description: `Reference ID: ${created.id}`,
      type: 'success',
    });

    navigate(`/reports/${created.id}`);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Report a Problem</h1>
          <p className="page-subtitle">
            Submit an urban infrastructure or cleanliness issue in your neighborhood.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 'var(--space-6)' }}>
        <ReportForm onSubmit={handleSubmit} submitLabel="Submit Report" />
      </div>
    </DashboardLayout>
  );
}

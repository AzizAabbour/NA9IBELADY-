export const STATUSES = [
  {
    id: 'pending',
    label: 'Pending',
    color: '#D97706',
    bgColor: 'var(--color-warning-bg)',
    borderColor: 'var(--color-warning-border)',
  },
  {
    id: 'in-progress',
    label: 'In Progress',
    color: '#2563EB',
    bgColor: 'var(--color-info-bg)',
    borderColor: 'var(--color-info-border)',
  },
  {
    id: 'resolved',
    label: 'Resolved',
    color: '#16A34A',
    bgColor: 'var(--color-success-bg)',
    borderColor: 'var(--color-success-border)',
  },
  {
    id: 'rejected',
    label: 'Rejected',
    color: '#DC2626',
    bgColor: 'var(--color-danger-bg)',
    borderColor: 'var(--color-danger-border)',
  },
];

export const getStatusById = (id) =>
  STATUSES.find((s) => s.id === id) || STATUSES[0];

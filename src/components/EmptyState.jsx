import { FileTextIcon } from '@radix-ui/react-icons';

export function EmptyState({
  title = 'No results found',
  description = 'Try adjusting your search or filter criteria.',
  action,
  icon: Icon = FileTextIcon,
}) {
  return (
    <div
      className="card"
      style={{
        padding: 'var(--space-12) var(--space-6)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-3)',
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'var(--color-surface-alt)',
          color: 'var(--color-text-muted)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon width={22} height={22} />
      </div>
      <h3 style={{ fontSize: '1.0625rem', fontWeight: 600 }}>{title}</h3>
      <p
        style={{
          fontSize: '0.875rem',
          color: 'var(--color-text-muted)',
          maxWidth: 400,
        }}
      >
        {description}
      </p>
      {action && <div style={{ marginTop: 'var(--space-2)' }}>{action}</div>}
    </div>
  );
}

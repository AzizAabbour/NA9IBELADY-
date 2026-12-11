export function StatisticsCard({ title, value, subtitle, icon: Icon, accentColor }) {
  return (
    <div
      className="card"
      style={{
        padding: 'var(--space-5)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 'var(--space-4)',
      }}
    >
      <div>
        <p
          style={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-1)',
          }}
        >
          {title}
        </p>
        <p
          style={{
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'var(--color-text)',
            lineHeight: 1.2,
          }}
        >
          {value}
        </p>
        {subtitle && (
          <p
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              marginTop: 'var(--space-2)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {Icon && (
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 'var(--radius-md)',
            backgroundColor: accentColor
              ? `${accentColor}18`
              : 'var(--color-primary-light)',
            color: accentColor || 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Icon width={20} height={20} />
        </div>
      )}
    </div>
  );
}

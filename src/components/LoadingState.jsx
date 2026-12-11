import { UpdateIcon } from '@radix-ui/react-icons';

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div
      style={{
        padding: 'var(--space-12)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-3)',
        color: 'var(--color-text-muted)',
      }}
    >
      <UpdateIcon
        width={24}
        height={24}
        style={{ animation: 'spin 1s linear infinite' }}
      />
      <span style={{ fontSize: '0.875rem' }}>{message}</span>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

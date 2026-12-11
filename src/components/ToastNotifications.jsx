import {
  CheckCircledIcon,
  CrossCircledIcon,
  InfoCircledIcon,
  Cross2Icon,
} from '@radix-ui/react-icons';
import { useToast } from '../hooks';

const ICONS = {
  success: CheckCircledIcon,
  error: CrossCircledIcon,
  info: InfoCircledIcon,
};

const COLORS = {
  success: 'var(--color-success)',
  error: 'var(--color-danger)',
  info: 'var(--color-secondary)',
};

export function ToastNotifications() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 2000,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-2)',
        maxWidth: 360,
        width: 'calc(100vw - 40px)',
      }}
    >
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || InfoCircledIcon;
        const color = COLORS[toast.type] || COLORS.info;

        return (
          <div
            key={toast.id}
            className="card"
            style={{
              padding: 'var(--space-3) var(--space-4)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 'var(--space-3)',
              boxShadow: 'var(--shadow-lg)',
              borderLeft: `4px solid ${color}`,
            }}
          >
            <Icon
              width={18}
              height={18}
              style={{ color, flexShrink: 0, marginTop: 2 }}
            />
            <div style={{ flex: 1 }}>
              {toast.title && (
                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                  {toast.title}
                </p>
              )}
              {toast.description && (
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: 'var(--color-text-muted)', padding: 2 }}
            >
              <Cross2Icon width={14} height={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

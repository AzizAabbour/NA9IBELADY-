import * as Dialog from '@radix-ui/react-dialog';
import { Cross2Icon, ExclamationTriangleIcon } from '@radix-ui/react-icons';

export function ConfirmationDialog({
  open,
  onOpenChange,
  title = 'Confirm Action',
  description = 'Are you sure you want to proceed? This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(2px)',
            zIndex: 1000,
          }}
        />
        <Dialog.Content
          style={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '92vw',
            maxWidth: 440,
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 1001,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 'var(--space-3)',
              marginBottom: 'var(--space-3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--radius-full)',
                  backgroundColor:
                    variant === 'danger'
                      ? 'var(--color-danger-bg)'
                      : 'var(--color-warning-bg)',
                  color:
                    variant === 'danger'
                      ? 'var(--color-danger)'
                      : 'var(--color-warning)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ExclamationTriangleIcon width={18} height={18} />
              </div>
              <Dialog.Title style={{ fontSize: '1.0625rem', fontWeight: 600 }}>
                {title}
              </Dialog.Title>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                className="btn-ghost"
                aria-label="Close dialog"
                style={{ padding: 4, borderRadius: 'var(--radius-sm)' }}
              >
                <Cross2Icon width={16} height={16} />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description
            style={{
              fontSize: '0.875rem',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--space-6)',
              lineHeight: 1.5,
            }}
          >
            {description}
          </Dialog.Description>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 'var(--space-3)',
            }}
          >
            <Dialog.Close asChild>
              <button type="button" className="btn btn-outline btn-sm">
                {cancelLabel}
              </button>
            </Dialog.Close>
            <button
              type="button"
              className={`btn btn-sm ${
                variant === 'danger' ? 'btn-danger' : 'btn-primary'
              }`}
              onClick={() => {
                onConfirm();
                onOpenChange(false);
              }}
            >
              {confirmLabel}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

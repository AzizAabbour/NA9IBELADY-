import { MagnifyingGlassIcon, Cross2Icon } from '@radix-ui/react-icons';

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by title, location, or ID...',
}) {
  return (
    <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
      <MagnifyingGlassIcon
        width={16}
        height={16}
        style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--color-text-muted)',
          pointerEvents: 'none',
        }}
      />
      <input
        type="text"
        className="form-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        style={{ paddingLeft: 36, paddingRight: value ? 34 : 12 }}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--color-text-muted)',
            display: 'flex',
            alignItems: 'center',
            padding: 2,
          }}
        >
          <Cross2Icon width={14} height={14} />
        </button>
      )}
    </div>
  );
}

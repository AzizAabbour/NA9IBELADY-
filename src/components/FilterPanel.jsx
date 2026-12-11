import { CATEGORIES } from '../constants/categories';
import { STATUSES } from '../constants/statuses';

export function FilterPanel({
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sortBy,
  onSortChange,
  onReset,
}) {
  const hasFilters = category !== 'all' || status !== 'all';

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--space-3)',
        alignItems: 'center',
      }}
    >
      <select
        className="form-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
        style={{ width: 'auto', minWidth: 170 }}
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>

      <select
        className="form-select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filter by status"
        style={{ width: 'auto', minWidth: 150 }}
      >
        <option value="all">All Statuses</option>
        {STATUSES.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>

      {onSortChange && (
        <select
          className="form-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort reports"
          style={{ width: 'auto', minWidth: 145 }}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      )}

      {hasFilters && onReset && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          Reset Filters
        </button>
      )}
    </div>
  );
}

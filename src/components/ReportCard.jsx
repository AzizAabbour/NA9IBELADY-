import { Link } from 'react-router-dom';
import {
  SewingPinIcon,
  CalendarIcon,
  ArrowRightIcon,
} from '@radix-ui/react-icons';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';
import { formatDate } from '../utils/dateUtils';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80';

export function ReportCard({ report, layout = 'grid' }) {
  const imageSrc =
    report.images && report.images.length > 0 ? report.images[0] : FALLBACK_IMAGE;

  const isList = layout === 'list';

  return (
    <article
      className="card card-hover"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: isList ? 'row' : 'column',
        flexWrap: isList ? 'wrap' : 'nowrap',
      }}
    >
      <div
        style={{
          width: isList ? 240 : '100%',
          height: isList ? 'auto' : 190,
          minHeight: isList ? 170 : 190,
          flexShrink: 0,
          backgroundColor: 'var(--color-surface-alt)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <img
          src={imageSrc}
          alt={report.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <span
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            backgroundColor: 'rgba(15, 23, 42, 0.78)',
            color: '#FFFFFF',
            fontSize: '0.7rem',
            fontWeight: 600,
            padding: '0.2rem 0.5rem',
            borderRadius: 'var(--radius-sm)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {report.id}
        </span>
      </div>

      <div
        style={{
          padding: 'var(--space-4) var(--space-5)',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          gap: 'var(--space-3)',
          minWidth: 240,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-2)',
          }}
        >
          <CategoryBadge category={report.category} />
          <StatusBadge status={report.status} />
        </div>

        <h3
          style={{
            fontSize: '1.03125rem',
            fontWeight: 600,
            lineHeight: 1.35,
            color: 'var(--color-text)',
          }}
        >
          <Link to={`/reports/${report.id}`}>{report.title}</Link>
        </h3>

        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {report.description}
        </p>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 'var(--space-3)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-2)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <SewingPinIcon width={13} height={13} />
              {report.location}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CalendarIcon width={13} height={13} />
              {formatDate(report.date)}
            </span>
          </div>

          <Link
            to={`/reports/${report.id}`}
            className="btn btn-outline btn-sm"
          >
            <span>View Details</span>
            <ArrowRightIcon width={13} height={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}

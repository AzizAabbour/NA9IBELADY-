import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  UploadIcon,
  Cross2Icon,
  SewingPinIcon,
  CheckIcon,
} from '@radix-ui/react-icons';
import { CATEGORIES } from '../constants/categories';
import { CASABLANCA_CENTER } from '../data/mockReports';
import { MapView } from './MapView';

const reportSchema = z.object({
  title: z
    .string()
    .min(6, 'Title must be at least 6 characters')
    .max(120, 'Title must be under 120 characters'),
  category: z.string().min(1, 'Please select a category'),
  description: z
    .string()
    .min(15, 'Please provide a detailed description (at least 15 characters)')
    .max(1000, 'Description is too long'),
  location: z
    .string()
    .min(5, 'Please enter a valid street address or neighborhood'),
  date: z.string().min(1, 'Please select the report date'),
});

export function ReportForm({ initialData = null, onSubmit, submitLabel = 'Submit Report' }) {
  const [coordinates, setCoordinates] = useState(
    initialData?.coordinates || CASABLANCA_CENTER
  );
  const [images, setImages] = useState(initialData?.images || []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      title: initialData?.title || '',
      category: initialData?.category || '',
      description: initialData?.description || '',
      location: initialData?.location || '',
      date: initialData?.date || new Date().toISOString().slice(0, 10),
    },
  });

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev.slice(0, 3), reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = (data) => {
    onSubmit({
      ...data,
      coordinates,
      images,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}
      noValidate
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'var(--space-5)',
        }}
      >
        <div className="form-group">
          <label htmlFor="title" className="form-label form-label-required">
            Issue Title
          </label>
          <input
            id="title"
            type="text"
            className={`form-input ${errors.title ? 'form-input-error' : ''}`}
            placeholder="e.g., Deep pothole near Boulevard Zerktouni"
            {...register('title')}
          />
          {errors.title && <span className="form-error">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label form-label-required">
            Category
          </label>
          <select
            id="category"
            className={`form-select ${errors.category ? 'form-input-error' : ''}`}
            {...register('category')}
          >
            <option value="">Select an issue category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          {errors.category && (
            <span className="form-error">{errors.category.message}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label form-label-required">
          Detailed Description
        </label>
        <textarea
          id="description"
          rows={4}
          className={`form-textarea ${errors.description ? 'form-input-error' : ''}`}
          placeholder="Describe the issue clearly, including severity and any nearby landmarks..."
          {...register('description')}
        />
        {errors.description && (
          <span className="form-error">{errors.description.message}</span>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 'var(--space-5)',
        }}
      >
        <div className="form-group">
          <label htmlFor="location" className="form-label form-label-required">
            Location / Address
          </label>
          <input
            id="location"
            type="text"
            className={`form-input ${errors.location ? 'form-input-error' : ''}`}
            placeholder="e.g., Avenue Hassan II, Casablanca"
            {...register('location')}
          />
          {errors.location && (
            <span className="form-error">{errors.location.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="date" className="form-label form-label-required">
            Date Observed
          </label>
          <input
            id="date"
            type="date"
            className={`form-input ${errors.date ? 'form-input-error' : ''}`}
            {...register('date')}
          />
          {errors.date && <span className="form-error">{errors.date.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-2)',
          }}
        >
          <label className="form-label">Pin Exact Location on Map</label>
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: 'var(--font-mono)',
            }}
          >
            <SewingPinIcon width={13} height={13} />
            {coordinates[0].toFixed(4)}, {coordinates[1].toFixed(4)}
          </span>
        </div>
        <p className="form-hint">Click anywhere on the Casablanca map to place the pin.</p>
        <MapView
          selectable
          center={coordinates}
          selectedPosition={coordinates}
          onSelectPosition={setCoordinates}
          height={300}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Attach Photographs (Optional, up to 4)</label>
        <label
          htmlFor="image-upload"
          style={{
            border: '2px dashed var(--color-border-strong)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-6)',
            textAlign: 'center',
            cursor: 'pointer',
            backgroundColor: 'var(--color-surface-alt)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-2)',
          }}
        >
          <UploadIcon width={22} height={22} style={{ color: 'var(--color-secondary)' }} />
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
            Click to upload photos from your device
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            PNG, JPG, or WEBP
          </span>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            style={{ display: 'none' }}
          />
        </label>

        {images.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
              gap: 'var(--space-3)',
              marginTop: 'var(--space-3)',
            }}
          >
            {images.map((img, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  height: 96,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--color-border)',
                }}
              >
                <img
                  src={img}
                  alt={`Preview ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  aria-label="Remove image"
                  style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    width: 24,
                    height: 24,
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(15, 23, 42, 0.78)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Cross2Icon width={12} height={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={isSubmitting}
        >
          <CheckIcon width={16} height={16} />
          <span>{submitLabel}</span>
        </button>
      </div>
    </form>
  );
}

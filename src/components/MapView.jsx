import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';
import { CASABLANCA_CENTER } from '../data/mockReports';
import { getCategoryById } from '../constants/categories';
import { StatusBadge } from './StatusBadge';

// Fix default Leaflet marker icon in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function MapRecenter({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom(), { animate: true });
    }
  }, [center, zoom, map]);
  return null;
}

function LocationPickerHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      if (onSelect) {
        onSelect([
          Number(e.latlng.lat.toFixed(5)),
          Number(e.latlng.lng.toFixed(5)),
        ]);
      }
    },
  });
  return null;
}

export function MapView({
  reports = [],
  center = CASABLANCA_CENTER,
  zoom = 13,
  height = 420,
  selectable = false,
  selectedPosition = null,
  onSelectPosition = null,
  activeReportId = null,
  onSelectReport = null,
}) {
  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
      }}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ width: '100%', height: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapRecenter center={center} zoom={zoom} />

        {selectable && (
          <>
            <LocationPickerHandler onSelect={onSelectPosition} />
            {selectedPosition && (
              <Marker position={selectedPosition}>
                <Popup>Selected Issue Location</Popup>
              </Marker>
            )}
          </>
        )}

        {!selectable &&
          reports.map((report) => {
            if (!report.coordinates || report.coordinates.length !== 2) {
              return null;
            }
            const cat = getCategoryById(report.category);
            const isActive = activeReportId === report.id;

            return (
              <CircleMarker
                key={report.id}
                center={report.coordinates}
                radius={isActive ? 11 : 8}
                pathOptions={{
                  color: '#FFFFFF',
                  weight: isActive ? 3 : 2,
                  fillColor: cat.color,
                  fillOpacity: 0.92,
                }}
                eventHandlers={{
                  click: () => {
                    if (onSelectReport) onSelectReport(report);
                  },
                }}
              >
                <Popup>
                  <div style={{ minWidth: 210, padding: '2px 0' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 6,
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          color: cat.color,
                        }}
                      >
                        {cat.label}
                      </span>
                      <StatusBadge status={report.status} />
                    </div>
                    <p
                      style={{
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        marginBottom: 4,
                        lineHeight: 1.3,
                      }}
                    >
                      {report.title}
                    </p>
                    <p
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: 8,
                      }}
                    >
                      {report.location}
                    </p>
                    <Link
                      to={`/reports/${report.id}`}
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--color-secondary)',
                      }}
                    >
                      View Full Details →
                    </Link>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
      </MapContainer>
    </div>
  );
}

import { createContext, useCallback, useEffect, useState } from 'react';
import { MOCK_REPORTS } from '../data/mockReports';
import { storageService } from '../services/storageService';
import { generateReportId } from '../utils/dateUtils';

export const ReportsContext = createContext(null);

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState(() => {
    const saved = storageService.get(storageService.KEYS.REPORTS, null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    storageService.set(storageService.KEYS.REPORTS, MOCK_REPORTS);
    return MOCK_REPORTS;
  });

  useEffect(() => {
    storageService.set(storageService.KEYS.REPORTS, reports);
  }, [reports]);

  const addReport = useCallback((newReportData) => {
    const id = generateReportId();
    const now = new Date();
    const timeStr = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;

    const report = {
      ...newReportData,
      id,
      status: 'pending',
      timeline: [
        {
          status: 'pending',
          date: timeStr,
          note: 'Report submitted by citizen.',
        },
      ],
    };

    setReports((prev) => [report, ...prev]);
    return report;
  }, []);

  const updateReport = useCallback((id, updates) => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  }, []);

  const updateReportStatus = useCallback((id, newStatus, note) => {
    const now = new Date();
    const timeStr = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;

    setReports((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const timeline = Array.isArray(r.timeline) ? [...r.timeline] : [];
        timeline.push({
          status: newStatus,
          date: timeStr,
          note: note || `Status updated to ${newStatus}.`,
        });
        return { ...r, status: newStatus, timeline };
      })
    );
  }, []);

  const deleteReport = useCallback((id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const getReportById = useCallback(
    (id) => reports.find((r) => r.id === id) || null,
    [reports]
  );

  return (
    <ReportsContext.Provider
      value={{
        reports,
        addReport,
        updateReport,
        updateReportStatus,
        deleteReport,
        getReportById,
      }}
    >
      {children}
    </ReportsContext.Provider>
  );
}

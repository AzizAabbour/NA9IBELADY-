import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ReportsProvider } from './context/ReportsContext';
import { ToastNotifications } from './components/ToastNotifications';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { ReportProblemPage } from './pages/ReportProblemPage';
import { ExploreReportsPage } from './pages/ExploreReportsPage';
import { InteractiveMapPage } from './pages/InteractiveMapPage';
import { ReportDetailsPage } from './pages/ReportDetailsPage';
import { MyReportsPage } from './pages/MyReportsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <ReportsProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/report" element={<ReportProblemPage />} />
                <Route path="/explore" element={<ExploreReportsPage />} />
                <Route path="/map" element={<InteractiveMapPage />} />
                <Route path="/reports/:id" element={<ReportDetailsPage />} />
                <Route path="/my-reports" element={<MyReportsPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              <ToastNotifications />
            </BrowserRouter>
          </ReportsProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;

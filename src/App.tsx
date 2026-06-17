import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppClassic from './apps/AppClassic';
import AppFormOnly from './apps/AppFormOnly';
import AppCreationCenter from './apps/AppCreationCenter';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

  return (
    <BrowserRouter basename={basename}>
      <ErrorBoundary>
        <Routes>
        <Route path="/" element={<AppClassic />} />
        <Route path="/creation-center" element={<AppCreationCenter />} />
        <Route path="/form-only" element={<Navigate to="/creation-center" replace />} />
        <Route path="/form-only-legacy" element={<AppFormOnly />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

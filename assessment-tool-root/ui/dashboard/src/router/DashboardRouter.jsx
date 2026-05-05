// ui/dashboard/src/router/DashboardRouter.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';

import HomePage from '../pages/HomePage';
import SettingsPage from '../pages/SettingsPage';
import QuadrantPage from '../pages/QuadrantPage';
import CompareAxesPage from '../pages/CompareAxesPage';
import SummaryPage from '../pages/SummaryPage';

import Magnifier from '../components/Magnifier.jsx';
import Sidebar from '../components/Sidebar.jsx';
import ErrorBoundary from '../ErrorBoundary.jsx';

import { fetchTakers, fetchResults } from '../api/assessments';
import { ORDER as ORDER_RAW } from '../utils/constants';
import { ADMIN_BASE, NAV_ITEMS, pathFor, withSlashVariants } from './routes';

const FALLBACK_ORDER = [
  'Community and Support Networks',
  'Social and Cultural Learning',
  'Learning Preferences',
  'Motivation and Problem-Solving',
];
const ORDER = Array.isArray(ORDER_RAW) && ORDER_RAW.length ? ORDER_RAW : FALLBACK_ORDER;

function SafeWrap({ children }) {
  return <>{children}</>;
}

function useTakerIdFromPath() {
  const location = useLocation();
  const m = (location.pathname || '').match(/\/assessmenttaker\/(\d+)(?:\/|$)/);
  return m ? m[1] : undefined;
}

export default function DashboardRouter() {
  const location = useLocation();
  const navigate  = useNavigate();
  const takerId   = useTakerIdFromPath();
  const appRef    = useRef(null);

  const [takers, setTakers] = useState([]);
  const [apiData, setApiData] = useState({});
  const [hasSelection, setHasSelection] = useState(false);
  const [zoomEnabled, setZoomEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const here = useMemo(() => (location.pathname || '').replace(/\/+$/, ''), [location.pathname]);

  // Load list of takers
  useEffect(() => {
    fetchTakers()
      .then(setTakers)
      .catch(e => {
        console.error('Failed to load takers:', e);
        setError('Failed to load assessments');
      });
  }, []);

  // Load assessment data for current taker
  useEffect(() => {
    if (takerId) {
      setLoading(true);
      fetchResults(takerId)
        .then(json => {
          setApiData(json || {});
          setHasSelection(true);
          setError(null);
        })
        .catch(err => {
          console.error('Failed to load assessment:', err);
          setError('Failed to load assessment data');
          setHasSelection(false);
          setApiData({});
        })
        .finally(() => setLoading(false));
    } else {
      setHasSelection(false);
      setApiData({});
    }
  }, [takerId]);

  // Unpack safely
  const coords = hasSelection ? (apiData?.quadrant_coordinates || {}) : {};
  const averages = hasSelection ? (apiData?.category_averages || {}) : {};
  const summaryData = hasSelection
    ? (apiData?.recommendation_summary || apiData?.recommendations || [])
    : [];

  // Derived: readiness score & flags
  const numericScores = Object.values(averages).filter(v => typeof v === 'number' && Number.isFinite(v));
  const readinessScore = numericScores.length
    ? numericScores.reduce((a, b) => a + b, 0) / numericScores.length
    : 0;

  const flags = (ORDER.length ? ORDER : Object.keys(averages))
    .filter(cat => typeof averages[cat] === 'number' && averages[cat] <= 2)
    .map(cat => `High need in ${cat}`);

  // When a taker is chosen on Home
  const handleSelect = (id) => {
    setLoading(true);
    fetchResults(id)
      .then(json => {
        setApiData(json || {});
        setHasSelection(true);
        setError(null);
        navigate(pathFor('quadrant', id));
      })
      .catch(err => {
        console.error('Failed to load assessment:', err);
        setError('Failed to load assessment');
        alert('Failed to load assessment');
      })
      .finally(() => setLoading(false));
  };

  // Guard for pages that need data
  const DataRoute = ({ element, boundaryKey }) => {
    if (!hasSelection) return <Navigate to={`${ADMIN_BASE}/choose`} replace />;
    return <ErrorBoundary boundaryKey={boundaryKey}>{element}</ErrorBoundary>;
  };

  return (
    <div className="app-container" ref={appRef}>
      <div className="dashboard-layout">
        <aside className="sidebar">
          <nav className="nav-buttons">
            {NAV_ITEMS.map(item => {
              const to = pathFor(item.key, takerId);
              const isActive = here === to.replace(/\/+$/, '');
              return (
                <Link
                  key={item.key}
                  to={to}
                  className={isActive ? 'active' : ''}
                  onClick={(e) => {
                    if (!hasSelection && !['choose', 'settings'].includes(item.key)) {
                      e.preventDefault();
                      alert('Please select an assessment first from the Home page');
                    }
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Left sidebar with Pie + Flags + Export + Magnifier */}
          <Sidebar
            hasSelection={hasSelection}
            coords={coords}
            readinessScore={readinessScore}
            flags={flags}
            zoomEnabled={zoomEnabled}
            setZoomEnabled={setZoomEnabled}
          />
        </aside>

        <main className="main-content">
          {loading && (
            <div className="loading-overlay">
              <div className="loading-spinner">Loading...</div>
            </div>
          )}

          {error && (
            <div className="error-message">
              <h3>Error</h3>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>Retry</button>
            </div>
          )}

          {/* Wrap ALL routes so any page error is caught */}
          <ErrorBoundary boundaryKey={here}>
            <Routes>
              {/* Home */}
              {withSlashVariants(`${ADMIN_BASE}/choose`).map((p) => (
                <Route
                  key={p}
                  path={p}
                  element={<HomePage takers={takers} onSelect={handleSelect} loading={loading} />}
                />
              ))}

              {/* Quadrant */}
              {withSlashVariants(`${ADMIN_BASE}/:takerId/quadrant`).map((p) => (
                <Route
                  key={p}
                  path={p}
                  element={
                    <DataRoute
                      boundaryKey="QuadrantPage"
                      element={
                        <SafeWrap>
                          <QuadrantPage coords={coords} zoomEnabled={zoomEnabled} />
                        </SafeWrap>
                      }
                    />
                  }
                />
              ))}

              {/* Compare Axes */}
              {withSlashVariants(`${ADMIN_BASE}/:takerId/compare`).map((p) => (
                <Route
                  key={p}
                  path={p}
                  element={
                    <DataRoute
                      boundaryKey="CompareAxesPage"
                      element={
                        <SafeWrap>
                          <CompareAxesPage coords={coords} zoomEnabled={zoomEnabled} />
                        </SafeWrap>
                      }
                    />
                  }
                />
              ))}

              {/* Summary (per taker) */}
              {withSlashVariants(`${ADMIN_BASE}/:takerId/summary`).map((p) => (
                <Route
                  key={p}
                  path={p}
                  element={
                    <DataRoute
                      boundaryKey="SummaryPage"
                      element={
                        <SafeWrap>
                          <SummaryPage summaryData={summaryData} coords={coords} averages={averages} />
                        </SafeWrap>
                      }
                    />
                  }
                />
              ))}

              {/* Settings — standalone (no takerId) */}
              {withSlashVariants(`${ADMIN_BASE}/settings`).map((p) => (
                <Route key={p} path={p} element={<SettingsPage />} />
              ))}

              {/* Legacy redirect: /:takerId/settings -> /settings */}
              {withSlashVariants(`${ADMIN_BASE}/:takerId/settings`).map((p) => (
                <Route
                  key={`legacy-${p}`}
                  path={p}
                  element={<Navigate to={`${ADMIN_BASE}/settings`} replace />}
                />
              ))}

              {/* Default & Safety Net */}
              <Route path={`${ADMIN_BASE}`} element={<Navigate to={`${ADMIN_BASE}/choose`} replace />} />
              <Route path="*" element={<Navigate to={`${ADMIN_BASE}/choose`} replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>

      {/* Global Magnifier overlay */}
      {zoomEnabled && <Magnifier containerRef={appRef} zoomLevel={2} size={200} />}
    </div>
  );
}


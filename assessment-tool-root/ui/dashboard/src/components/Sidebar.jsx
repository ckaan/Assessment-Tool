// ui/dashboard/src/components/Sidebar.jsx
import React from 'react';
import { Pie } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels'; // local plugin only for this chart
import { exportCsv } from '../api/assessments';

// Tiny inline error boundary just for the chart area
class ChartBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(err) {
    // eslint-disable-next-line no-console
    console.error('Pie render failed:', err);
  }
  render() {
    if (this.state.error) {
      return (
        <div
          className="sb-alert"
          style={{
            fontSize: 12,
            color: '#b45309',
            background: '#fff7ed',
            padding: 8,
            borderRadius: 6,
          }}
        >
          Readiness chart unavailable.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function Sidebar({
  hasSelection,
  coords = {},
  readinessScore = 0,
  flags = [],
  zoomEnabled,
  setZoomEnabled,
}) {
  // ——— Sidebar ALWAYS renders; we just switch content states ———
  const safeReadiness = Number.isFinite(+readinessScore) ? +readinessScore : 0;
  const pct = Math.max(0, Math.min(100, Math.round((safeReadiness / 5) * 100)));

  const flagsArr = Array.isArray(flags) ? flags : [];
  const hasCoords = coords && typeof coords === 'object' && Object.keys(coords).length > 0;

  const handleExport = () => {
    try {
      exportCsv(coords || {});
    } catch (e) {
      alert('Export failed. See console for details.');
      // eslint-disable-next-line no-console
      console.error('exportCsv failed:', e);
    }
  };

  const strengths = Number.isFinite(safeReadiness) ? safeReadiness : 0;
  const weaknesses = Math.max(0, 5 - strengths);

  // If no selection, we still render a chart, but with an empty, subtle state
  const canRenderPie = Number.isFinite(strengths) && Number.isFinite(weaknesses);

  const pieData = {
    labels: ['Strengths', 'Weaknesses'],
    datasets: [
      {
        data: hasSelection ? [strengths, weaknesses] : [0.001, 4.999], // tiny slice so the pie renders consistently
        backgroundColor: ['#4caf50', '#e0e0e0'],
        borderWidth: 2,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'bottom' },
      tooltip: { enabled: !!hasSelection },
      datalabels: {
        display: true,
        formatter: (v) => {
          const denom = strengths + weaknesses || 1;
          const pctVal = hasSelection ? Math.round((v / denom) * 100) : 0;
          return `${pctVal}%`;
        },
        anchor: 'center',
        align: 'center',
        color: '#111',
        font: (ctx) => ({
          weight: 'bold',
          size: Math.max(10, Math.min(14, ((ctx?.chart?.width || 220) / 22) | 0)),
        }),
      },
    },
  };

  return (
    <div className="sidebar-shell">
      {/* Zoom toggle is always present to keep layout identical */}
      <button
        className={`magnifier-button ${zoomEnabled ? 'active' : ''}`}
        onClick={() => setZoomEnabled((z) => !z)}
        title={zoomEnabled ? 'Disable magnifier' : 'Enable magnifier'}
      >
        {zoomEnabled ? '🔍– Off' : '🔍+ On'}
      </button>

      <div className="sidebar-info sidebar-grid">
        {/* Readiness card: identical structure whether selected or not */}
        <section className="sb-card sb-readiness">
          <h3>Readiness</h3>
          <div
            className="sb-kpi"
            aria-label={`Readiness ${hasSelection ? pct : 0}%`}
            style={{
              fontSize: 24,
              fontWeight: 600,
              marginBottom: 8,
              textAlign: 'center',
              opacity: hasSelection ? 1 : 0.6,
            }}
          >
            {hasSelection ? pct : 0}%
          </div>

          {canRenderPie ? (
            <ChartBoundary>
              <div className="sb-chart" style={{ width: '100%', height: 160 }}>
                <Pie
                  data={pieData}
                  options={pieOptions}
                  plugins={[ChartDataLabels]}
                  role="img"
                  aria-label={`Readiness pie: ${hasSelection ? pct : 0}% ready (strengths vs weaknesses)`}
                />
              </div>
            </ChartBoundary>
          ) : (
            <div className="sb-muted" style={{ fontSize: 12 }}>Chart not available.</div>
          )}

          {!hasSelection && (
            <p className="sb-muted" style={{ marginTop: 8, fontSize: 12, textAlign: 'center' }}>
              Select an assessment to populate these metrics.
            </p>
          )}
        </section>

        {/* Flags card: identical shell; empty state when none/selection missing */}
        <section className="sb-card sb-flags">
          <h3>Flags</h3>
          {hasSelection && flagsArr.length ? (
            <ul className="sb-flags-list" style={{ margin: 0, paddingLeft: 18 }}>
              {flagsArr.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          ) : (
            <p className="sb-muted">No flags.</p>
          )}
        </section>

        {/* Export/Print: buttons always present for consistent look, disabled without data */}
        <section className="sb-card sb-actions export-buttons" style={{ display: 'grid', gap: 8 }}>
          <button onClick={handleExport} disabled={!hasCoords}>
            Export CSV
          </button>
          <button onClick={() => window.print()} disabled={!hasSelection}>
            Download PDF
          </button>
          {!hasSelection && (
            <div className="sb-muted" style={{ fontSize: 12 }}>Select an assessment to enable actions.</div>
          )}
        </section>
      </div>
    </div>
  );
}

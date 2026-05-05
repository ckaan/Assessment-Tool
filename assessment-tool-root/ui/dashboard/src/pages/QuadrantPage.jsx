// ui/dashboard/src/pages/QuadrantPage.jsx
import React, { useMemo } from 'react';
import { Scatter } from 'react-chartjs-2';
import { ORDER } from '../utils/constants';
import { speak } from '../utils/voiceAssistant';

// Stable map: first 4 categories → A, B, C, D
const LETTERS = ['A', 'B', 'C', 'D'];
const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

// Color-blind–friendly palette (Okabe–Ito like)
// A, B, C, D respectively:
const LETTER_COLORS = ['#0072B2', '#E69F00', '#009E73', '#D55E00'];

// Determine quadrant (Q1 top-right; Q2 top-left; Q3 bottom-left; Q4 bottom-right)
function quadrantFrom(x, y, mid = 3) {
  if (!isNum(x) || !isNum(y)) return 0;
  if (x >= mid && y >= mid) return 1;
  if (x <  mid && y >= mid) return 2;
  if (x <  mid && y <  mid) return 3;
  return 4;
}

/**
 * Draw A/B/C/D near each valid point without using chartjs-plugin-datalabels.
 * This avoids controller crashes and keeps things light.
 */
const pointLettersPlugin = {
  id: 'pointLetters',
  afterDatasetsDraw(chart) {
    const ds = chart.data.datasets?.find((d) => d.type === 'scatter');
    if (!ds || !Array.isArray(ds.data)) return;

    const { ctx, scales } = chart;
    const xScale = scales.x;
    const yScale = scales.y;

    ctx.save();
    ctx.font = `bold ${Math.max(11, Math.min(14, chart.width / 55))}px system-ui, -apple-system, Segoe UI, Roboto, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = '#111';

    // We stored letter on each data point object for reliable labeling
    ds.data.forEach((pt) => {
      if (!pt || !isNum(pt.x) || !isNum(pt.y)) return;
      const x = xScale.getPixelForValue(pt.x);
      const y = yScale.getPixelForValue(pt.y);
      ctx.fillText(pt._letter || '?', x, y - 6);
    });

    ctx.restore();
  },
};

export default function QuadrantPage({
  coords = {},
  averages = {},            // optional; if omitted we’ll compute (x+y)/2
  zoomEnabled = false,
}) {
  // Build points from coords; keep order aligned with LETTERS/ORDER
  const points = useMemo(() => {
    return ORDER.map((cat, i) => {
      const x = Number(coords?.[cat]?.x);
      const y = Number(coords?.[cat]?.y);
      const avgProvided = Number(averages?.[cat]);
      const avg =
        isNum(avgProvided)
          ? avgProvided
          : (isNum(x) && isNum(y) ? (x + y) / 2 : null);

      return {
        cat,
        letter: LETTERS[i] || String.fromCharCode(65 + i),
        color: LETTER_COLORS[i % LETTER_COLORS.length],
        x: isNum(x) ? x : null,
        y: isNum(y) ? y : null,
        avg: isNum(avg) ? avg : null,
        q: isNum(x) && isNum(y) ? quadrantFrom(x, y, 3) : 0,
      };
    });
  }, [coords, averages]);

  // Dynamic, human-readable alt text (nicely indented)
  const altText = useMemo(() => {
    const lines = points.map((p) => {
      if (p.x != null && p.y != null) {
        const avgStr = p.avg != null ? p.avg.toFixed(2) : 'N/A';
        return `  ${p.letter}. ${p.cat} — in Quadrant ${p.q} at (${p.x.toFixed(2)}, ${p.y.toFixed(2)}), average ${avgStr}`;
      }
      return `  ${p.letter}. ${p.cat} — (no data)`;
    });
    return `Quadrant overview:\n${lines.join('\n')}`;
  }, [points]);

  // Visible points for the chart with color baked onto each point
  const visiblePoints = points
    .filter((p) => p.x != null && p.y != null)
    .map((p) => ({
      x: p.x,
      y: p.y,
      _letter: p.letter,          // for our custom letters plugin
      _color: p.color,            // keep original color for borders if needed
    }));

  const pointRadius = (w) => Math.max(5, Math.min(9, (w || 600) / 120));

  const scatterData = {
    datasets: [
      // crosshair lines
      {
        label: 'Horz',
        type: 'line',
        data: [{ x: 1, y: 3 }, { x: 5, y: 3 }],
        borderColor: '#9ca3af',
        borderWidth: 1.25,
        pointRadius: 0,
        order: 0,
      },
      {
        label: 'Vert',
        type: 'line',
        data: [{ x: 3, y: 1 }, { x: 3, y: 5 }],
        borderColor: '#9ca3af',
        borderWidth: 1.25,
        pointRadius: 0,
        order: 0,
      },
      // the points (colored per letter)
      {
        label: 'Quadrant',
        type: 'scatter',
        parsing: false,
        showLine: false,
        data: visiblePoints,
        pointRadius: (ctx) => pointRadius(ctx?.chart?.width),
        pointBackgroundColor: visiblePoints.map((p) => p._color),
        pointBorderColor: visiblePoints.map((p) => '#111'),
        pointBorderWidth: 2,      // strong contrast border
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // let container control height
    plugins: {
      title: { display: true, text: 'Assessment Overview' },
      legend: { display: false },
      tooltip: {
        mode: 'nearest',
        intersect: true,
        callbacks: {
          // Tooltip shows the matching letter/color contextually
          label: (ctx) => {
            const pt = visiblePoints[ctx.dataIndex];
            if (!pt) return `(${ctx.parsed.x}, ${ctx.parsed.y})`;
            const idx = points.findIndex(
              (p) => p.x === pt.x && p.y === pt.y && p.letter === pt._letter
            );
            const label =
              idx >= 0 ? `${points[idx].letter}. ${points[idx].cat}` : 'Point';
            return `${label}: (${ctx.parsed.x}, ${ctx.parsed.y})`;
          },
        },
      },
      zoom: {
        pan: { enabled: zoomEnabled, mode: 'xy' },
        zoom: { wheel: { enabled: zoomEnabled }, pinch: { enabled: zoomEnabled }, mode: 'xy' },
      },
      datalabels: { display: false }, // ensure disabled here
    },
    layout: { padding: { top: 10, right: 12, bottom: 10, left: 8 } },
    scales: {
      x: { type: 'linear', min: 1, max: 5, title: { display: true, text: 'X' }, grid: { color: '#e5e7eb' } },
      y: { min: 1, max: 5, title: { display: true, text: 'Y' }, grid: { color: '#e5e7eb' } },
    },
  };

  return (
    <div>
      {/* Responsive canvas wrapper (prevents over-large charts on big screens) */}
      <div style={{ width: '100%', height: 'clamp(260px, 56vh, 640px)' }}>
        <Scatter
          data={scatterData}
          options={options}
          plugins={[pointLettersPlugin]}
          role="img"
          aria-label="Quadrant scatter plot"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Box 1: Categories & Results (badges colored to match dots) */}
      <div
        style={{
          marginTop: 12,
          padding: 12,
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          background: '#fff',
        }}
      >
        <strong style={{ display: 'block', marginBottom: 8 }}>
          Categories & Results
        </strong>
        <ul style={{ margin: 0, paddingLeft: 16 }}>
          {points.map((p) => {
            const fg = '#ffffff';
            return (
              <li key={p.letter} style={{ marginBottom: 6 }}>
                <span
                  style={{
                    display: 'inline-block',
                    minWidth: 22,
                    height: 22,
                    lineHeight: '22px',
                    textAlign: 'center',
                    borderRadius: 6,
                    background: p.color,
                    color: fg,
                    fontWeight: 800,
                    marginRight: 8,
                    border: '1px solid #111',
                  }}
                  aria-hidden="true"
                >
                  {p.letter}
                </span>
                <span style={{ fontWeight: 600 }}>{p.cat}</span>{' '}
                {p.x != null && p.y != null ? (
                  <>
                    — Quadrant <strong>{p.q}</strong>, coords{' '}
                    <code>({p.x.toFixed(2)}, {p.y.toFixed(2)})</code>, avg{' '}
                    <code>{p.avg != null ? p.avg.toFixed(2) : 'N/A'}</code>
                  </>
                ) : (
                  '— (no data)'
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Box 2: Accessibility / Alt Text + Voice */}
      <div
        style={{
          marginTop: 12,
          padding: 12,
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          background: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <strong style={{ marginRight: 'auto' }}>Accessibility</strong>
          <button
            type="button"
            onClick={() => {
              if (!window.speechSynthesis) {
                alert('Speech synthesis not supported in this browser');
                return;
              }
              speak(altText);
            }}
          >
            🔊 Read summary
          </button>
        </div>

        <pre
          role="region"
          aria-live="polite"
          style={{
            margin: 0,
            padding: 12,
            background: '#fff',
            borderRadius: 6,
            border: '1px solid #e5e7eb',
            overflowX: 'auto',
            whiteSpace: 'pre-wrap',
            fontSize: 13,
            lineHeight: 1.35,
          }}
        >
{altText}
        </pre>
      </div>
    </div>
  );
}

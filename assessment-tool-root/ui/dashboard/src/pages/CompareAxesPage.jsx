// ui/dashboard/src/pages/CompareAxesPage.jsx
import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import { speak } from '../utils/voiceAssistant';

const X_COLOR = '#1f77b4';     // blue (color-blind friendly)
const Y_COLOR = '#d62728';     // red
const ORIGIN_COLOR = '#9ca3af';// gray

// Canonical category keys
const C_COMMUNITY = 'Community and Support Networks';
const C_SOCIAL    = 'Social and Cultural Learning';
const C_LEARNING  = 'Learning Preferences';
const C_MOTIV     = 'Motivation and Problem-Solving';

const isNum = v => typeof v === 'number' && Number.isFinite(v);

export default function CompareAxesPage({ coords = {}, zoomEnabled = false }) {
  // Safely pluck values (may be null if missing)
  const xSocial   = isNum(+coords?.[C_SOCIAL]?.x)   ? +coords[C_SOCIAL].x   : null;
  const xLearning = isNum(+coords?.[C_LEARNING]?.x) ? +coords[C_LEARNING].x : null;
  const yComm     = isNum(+coords?.[C_COMMUNITY]?.y)? +coords[C_COMMUNITY].y: null;
  const yMotiv    = isNum(+coords?.[C_MOTIV]?.y)    ? +coords[C_MOTIV].y    : null;

  // X-pair occupies slots 0–1, Y-pair occupies slots 2–3
  const labels = [
    'Social & Cultural Learning',
    'Learning Preferences',
    'Community & Support Networks',
    'Motivation & Problem-Solving',
  ];

  const data = useMemo(() => ({
    labels,
    datasets: [
      {
        label: 'X pair',
        data: [xSocial, xLearning, null, null],
        borderColor: X_COLOR,
        backgroundColor: 'transparent',
        pointBackgroundColor: X_COLOR,
        pointBorderColor: '#111',
        pointRadius: 5,
        spanGaps: false,
        tension: 0.25,
      },
      {
        label: 'Y pair',
        data: [null, null, yComm, yMotiv],
        borderColor: Y_COLOR,
        backgroundColor: 'transparent',
        pointBackgroundColor: Y_COLOR,
        pointBorderColor: '#111',
        pointRadius: 5,
        spanGaps: false,
        tension: 0.25,
      },
      {
        label: 'Origin',
        data: [3, 3, 3, 3],
        borderColor: ORIGIN_COLOR,
        backgroundColor: 'transparent',
        borderDash: [6, 6],
        pointRadius: 0,
        tension: 0,
      },
    ],
  }), [xSocial, xLearning, yComm, yMotiv]);

  const options = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { boxWidth: 18, usePointStyle: true },
      },
      title: { display: true, text: 'Compare Axes (paired)' },
      tooltip: { intersect: false, mode: 'index' },
      datalabels: { display: false }, // in case the plugin is globally registered
      zoom: {
        pan:  { enabled: zoomEnabled, mode: 'x' },
        zoom: { wheel: { enabled: zoomEnabled }, pinch: { enabled: zoomEnabled }, mode: 'x' },
      },
    },
    scales: {
      x: {
        title: { display: true, text: 'Categories' },
        ticks: { autoSkip: false, maxRotation: 25, minRotation: 0 },
        grid:  { color: '#e5e7eb' },
      },
      y: {
        min: 1,
        max: 5,
        title: { display: true, text: 'Score' },
        grid:  { color: '#e5e7eb' },
      },
    },
  }), [zoomEnabled]);

  // Accessible summary + voice
  const altText = useMemo(() => {
    const fmt = (v) => (v == null ? 'n/a' : v.toFixed(2));
    return [
      'Compare Axes paired view.',
      `X pair — Social & Cultural Learning: ${fmt(xSocial)}, Learning Preferences: ${fmt(xLearning)}.`,
      `Y pair — Community & Support Networks: ${fmt(yComm)}, Motivation & Problem-Solving: ${fmt(yMotiv)}.`,
      'Origin baseline at 3.',
    ].join(' ');
  }, [xSocial, xLearning, yComm, yMotiv]);

  return (
    <div>
      {/* Top info panels (two category names per line with their values) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 12,
          marginBottom: 12,
        }}
      >
        <section
          aria-labelledby="compare-xline-title"
          style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12, background: '#fff' }}
        >
          <h3 id="compare-xline-title" style={{ margin: 0, marginBottom: 8 }}>
            X pair (categories & values)
          </h3>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li><strong>Social & Cultural Learning</strong>: {xSocial != null ? xSocial.toFixed(2) : 'n/a'}</li>
            <li><strong>Learning Preferences</strong>: {xLearning != null ? xLearning.toFixed(2) : 'n/a'}</li>
          </ul>
        </section>

        <section
          aria-labelledby="compare-yline-title"
          style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12, background: '#fff' }}
        >
          <h3 id="compare-yline-title" style={{ margin: 0, marginBottom: 8 }}>
            Y pair (categories & values)
          </h3>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li><strong>Community & Support Networks</strong>: {yComm != null ? yComm.toFixed(2) : 'n/a'}</li>
            <li><strong>Motivation & Problem-Solving</strong>: {yMotiv != null ? yMotiv.toFixed(2) : 'n/a'}</li>
          </ul>
        </section>

        <section
          aria-labelledby="compare-alt-title"
          style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12, background: '#fff' }}
        >
          <h3 id="compare-alt-title" style={{ margin: 0, marginBottom: 8 }}>
            Accessible Summary
          </h3>
          <p style={{ marginTop: 0 }}>{altText}</p>
          <button type="button" onClick={() => speak(altText)}>🔊 Read summary</button>
        </section>
      </div>

      {/* Chart (responsive height) */}
      <div style={{ width: '100%', height: 'clamp(260px, 56vh, 640px)' }}>
        <Line
          data={data}
          options={options}
          role="img"
          aria-label={altText}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
}


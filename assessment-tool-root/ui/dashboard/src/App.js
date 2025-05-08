
// ui/dashboard/src/App.jsx
import React from 'react';
import {
  Chart as ChartJS,
  PointElement,
  LineElement,
  LinearScale,
  Title,
  Tooltip,
  CategoryScale,
  BarElement,
} from 'chart.js';
import { Scatter, Line } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import './App.css';

// register Chart.js components + plugin\ ChartJS.register(
  PointElement,
  LineElement,
  LinearScale,
  CategoryScale,
  BarElement,
  Title,
  Tooltip,
  ChartDataLabels
);

export default function App() {
  const { coords = {}, averages = {}, responses = [] } = window.assessmentData || {};
  const ORDER = [
    'Community and Support Networks',
    'Social and Cultural Learning',
    'Learning Preferences',
    'Motivation and Problem-Solving',
  ];

  // Quadrant overview path
  const path = ORDER.map(cat => ({ x: coords[cat]?.x, y: coords[cat]?.y }));
  if (path.length) path.push(path[0]);

  const quadrantData = {
    datasets: [{
      label: 'Quadrant Path',
      data: path,
      parsing: { xAxisKey: 'x', yAxisKey: 'y' },
      showLine: true,
      fill: false,
      borderColor: 'rgba(54,162,235,0.8)',
      backgroundColor: 'rgba(54,162,235,0.6)',
      pointRadius: 6,
      tension: 0.3,
      datalabels: { align: 'top', formatter: (_, ctx) => ORDER[ctx.dataIndex], font: { weight: 'bold' }, color: '#333' },
    }],
  };
  const quadrantOptions = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Quadrant Overview' },
      tooltip: { callbacks: { label: ctx => { const idx = ctx.dataIndex, cat = ORDER[idx], p = ctx.dataset.data[idx]; return `${cat}: (${p.x.toFixed(2)}, ${p.y.toFixed(2)})`; } } },
      datalabels: {},
    },
    scales: { x: { type: 'linear', min: 1, max: 5, title: { display: true, text: 'Dimension 1' } }, y: { min: 1, max: 5, title: { display: true, text: 'Dimension 2' } } },
  };

  // Line graph comparing axis scores across categories
  const labels = ORDER;
  const xScores = ORDER.map(cat => coords[cat]?.x);
  const yScores = ORDER.map(cat => coords[cat]?.y);
  const comparisonData = {
    labels,
    datasets: [
      { label: 'X Axis Score', data: xScores, borderColor: 'rgba(75,192,192,1)', fill: false },
      { label: 'Y Axis Score', data: yScores, borderColor: 'rgba(255,99,132,1)', fill: false },
    ],
  };
  const comparisonOptions = {
    responsive: true,
    plugins: { title: { display: true, text: 'Axis Scores Comparison by Category' } },
    scales: { x: { title: { display: true, text: 'Category' } }, y: { min: 1, max: 5, title: { display: true, text: 'Score (1–5)' } } },
  };

  return (
    <div className="dashboard-container">
      <h1>Assessment Dashboard</h1>
      <section className="averages-list"><h2>Category Averages</h2>
        <ul>{Object.entries(averages).map(([cat, avg]) => <li key={cat}><strong>{cat}:</strong> {avg.toFixed(2)}</li>)}</ul>
      </section>
      <div className="charts-grid">
        <div className="chart-card scatter-card"><Scatter data={quadrantData} options={quadrantOptions} /></div>
        <div className="chart-card comparison-card"><Line data={comparisonData} options={comparisonOptions} /></div>
      </div>
    </div>
  );
}



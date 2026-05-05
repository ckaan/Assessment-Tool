// ui/dashboard/src/index.js

// ——— Imports first (keeps ESLint happy) ———
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import ErrorBoundary from './ErrorBoundary';

// Register ALL Chart.js controllers/elements/scales/plugins at once
import { Chart as ChartJS, registerables } from 'chart.js';
import zoomPlugin from 'chartjs-plugin-zoom';
import ChartDataLabels from 'chartjs-plugin-datalabels';

// Register once (dev/HMR & prod safe)
if (!window.__chartsRegistered) {
  ChartJS.register(...registerables, zoomPlugin, ChartDataLabels);
  window.__chartsRegistered = true;
  // eslint-disable-next-line no-console
  console.info('[index] Chart.js registerables + plugins registered');
}

// ——— Render root ———
const rootEl = document.getElementById('root');
if (!rootEl) {
  // eslint-disable-next-line no-console
  console.error('No #root element found. Make sure your Django template has <div id="root"></div>.');
} else {
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  );
}


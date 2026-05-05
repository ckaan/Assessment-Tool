// ui/dashboard/src/App.js
import React from 'react';
import { HashRouter } from 'react-router-dom';
import './App.css';

import DashboardRouter from './router/DashboardRouter.jsx';

// Do not register Chart.js here — it’s already done in index.js
export default function App() {
  return (
    <HashRouter>
      <DashboardRouter />
    </HashRouter>
  );
}

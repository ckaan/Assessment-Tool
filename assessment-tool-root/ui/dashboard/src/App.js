// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Chart as ChartJS,
  PointElement,
  LineElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  BarElement,
  ArcElement
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import zoomPlugin from 'chartjs-plugin-zoom';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from 'react-router-dom';
import './App.css';

// components
import GraphWithDescription from './components/GraphWithDescription';
import Magnifier from './components/Magnifier';

// pages
import HomePage from './pages/HomePage';
import SettingsPage from './pages/SettingsPage';
import QuadrantPage from './pages/QuadrantPage';
import CompareAxesPage from './pages/CompareAxesPage';
import SocialVsLearningPage from './pages/SocialVsLearningPage';
import CommunityVsMotivationPage from './pages/CommunityVsMotivationPage';
import SummaryPage from './pages/SummaryPage';

// utils & api
import { ORDER } from './utils/constants';
import { describe } from './utils/describe';
import { fetchTakers, fetchResults, exportCsv } from './api/assessments';
import { speak } from './utils/voiceAssistant';

// register Chart.js
ChartJS.register(
  PointElement,
  LineElement,
  LinearScale,
  CategoryScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  ChartDataLabels,
  zoomPlugin
);

function Dashboard() {
  const { takerId, view } = useParams();
  const navigate = useNavigate();
  const appRef = useRef(null);

  // state
  const [takers, setTakers]           = useState([]);
  const [apiData, setApiData]         = useState({});
  const [hasSelection, setHasSelection] = useState(false);
  const [zoomEnabled, setZoomEnabled] = useState(false);

  // unpack API data
  const {
    quadrant_coordinates: coords = {},
    category_averages:     averages = {},
    recommendation_summary: summaryData = []
  } = hasSelection ? apiData : {};

  // readiness & flags
  const scores = Object.values(averages);
  const readinessScore = scores.length
    ? scores.reduce((a,b)=>a+b,0)/scores.length
    : 0;
  const flags = ORDER
    .filter(cat=>averages[cat]<=2)
    .map(cat=>`High need in ${cat}`);

  // sidebar pie
  const pieData = {
    labels: ['Strengths','Weaknesses'],
    datasets: [{
      data: [readinessScore, 5-readinessScore],
      backgroundColor: ['#4caf50','#e0e0e0'],
      borderWidth: 2
    }]
  };
  const pieOptions = {
    responsive: true,
    plugins: {
      datalabels: {
        display: true,
        formatter: v=>`${Math.round((v/5)*100)}%`,
        anchor: 'center',
        align: 'center'
      }
    }
  };

  // load takers
  useEffect(()=>{
    fetchTakers().then(setTakers).catch(e=>alert(e.message));
  },[]);

  // speak description on view change
  useEffect(()=>{
    if(hasSelection && view && !['choose','settings'].includes(view)){
      speak(describe(view, coords, readinessScore));
    }
  },[view, hasSelection, coords, readinessScore]);

  // select taker
  const handleSelect = id => {
    fetchResults(id)
      .then(json=>{
        setApiData(json);
        setHasSelection(true);
        navigate(`/admin/assessment/assessmenttaker/${id}/quadrant`);
      })
      .catch(()=>alert('Failed to load assessment'));
  };

  // nav buttons
  const navItems = [
    { key:'choose',   label:'Home',     path:'choose' },
    { key:'quadrant', label:'Quadrant', path:'quadrant' },
    { key:'compare',  label:'Compare Axes', path:'compare' },
    { key:'slp',      label:'Social vs Learning', path:'slp' },
    { key:'cm',       label:'Community vs Motivation', path:'cm' },
    { key:'summary',  label:'Summary',  path:'summary' },
    { key:'settings', label:'Settings', path:'settings' },
  ];

  // helper to curry describe util
  const getDesc = key => describe(key, coords, readinessScore);

  return (
    <div className="app-container" ref={appRef}>
      <div className="dashboard-layout">
        <aside className="sidebar">
          <nav className="nav-buttons">
            {navItems.map(item=>(
              <Link
                key={item.key}
                to={`/admin/assessment/assessmenttaker/${takerId||''}/${item.path}`}
                className={view===item.path ? 'active':''}
                onClick={e=>{
                  if(!hasSelection && !['choose','settings'].includes(item.key)){
                    e.preventDefault();
                  }
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            className={`magnifier-button ${zoomEnabled?'active':''}`}
            onClick={()=>setZoomEnabled(z=>!z)}
          >
            {zoomEnabled?'🔍– Off':'🔍+ On'}
          </button>
          <div className="sidebar-info">
            <section>
              <h3>Readiness</h3>
              <Pie
                data={pieData}
                options={pieOptions}
                role="img"
                aria-label={describe('pie', coords, readinessScore)}
              />
            </section>
            <section>
              <h3>Flags</h3>
              <ul>{flags.map(f=><li key={f}>{f}</li>)}</ul>
            </section>
            <section className="export-buttons">
              <button onClick={()=>exportCsv(coords)}>Export CSV</button>
              <button onClick={()=>window.print()}>Download PDF</button>
            </section>
          </div>
        </aside>

        <main className="main-content">
          <Routes>
            {/* Home */}
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/choose"
              element={<HomePage takers={takers} onSelect={handleSelect} />}
            />

            {/* Chart pages wrapped in GraphWithDescription */}
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/quadrant"
              element={
                <GraphWithDescription
                  viewKey="quadrant"
                  describe={getDesc}
                >
                  <QuadrantPage coords={coords} zoomEnabled={zoomEnabled} />
                </GraphWithDescription>
              }
            />
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/compare"
              element={
                <GraphWithDescription
                  viewKey="compare"
                  describe={getDesc}
                >
                  <CompareAxesPage coords={coords} zoomEnabled={zoomEnabled} />
                </GraphWithDescription>
              }
            />
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/slp"
              element={
                <GraphWithDescription
                  viewKey="slp"
                  describe={getDesc}
                >
                  <SocialVsLearningPage coords={coords} zoomEnabled={zoomEnabled} />
                </GraphWithDescription>
              }
            />
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/cm"
              element={
                <GraphWithDescription
                  viewKey="cm"
                  describe={getDesc}
                >
                  <CommunityVsMotivationPage coords={coords} zoomEnabled={zoomEnabled} />
                </GraphWithDescription>
              }
            />
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/summary"
              element={
                <GraphWithDescription
                  viewKey="summary"
                  describe={getDesc}
                >
                  <SummaryPage summaryData={summaryData} />
                </GraphWithDescription>
              }
            />

            {/* Settings (no graph) */}
            <Route
              path="/admin/assessment/assessmenttaker/:takerId/settings"
              element={<SettingsPage />}
            />
          </Routes>
        </main>
      </div>

      {zoomEnabled && (
        <Magnifier containerRef={appRef} zoomLevel={2} size={200} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Dashboard />
    </Router>
  );
}

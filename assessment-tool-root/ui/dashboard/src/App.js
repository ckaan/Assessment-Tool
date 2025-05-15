// ui/dashboard/src/App.jsx
import React, { useState } from 'react';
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
import { Scatter, Line, Pie } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import {
  ResponsiveContainer,
  ScatterChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ReferenceLine,
  Tooltip as ReTooltip,
  Legend as ReLegend,
  Scatter as ReScatter
} from 'recharts';
import './App.css';
import Home from './Home.jsx';
import Settings from './Settings.jsx';

// register Chart.js components + plugin
ChartJS.register(
  PointElement,
  LineElement,
  LinearScale,
  CategoryScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  ChartDataLabels
);

export default function App() {
  // include responses for customized summary
  
  const [apiData, setApiData]       = useState(window.assessmentData || {});
  const [hasSelection, setHasSelection] = useState(false);

  
  const { coords = {}, averages = {}, responses = [] } =
    hasSelection ? apiData : (window.assessmentData || {});
    
  const ORDER = [
    'Community and Support Networks',
    'Social and Cultural Learning',
    'Learning Preferences',
    'Motivation and Problem-Solving'
  ];

  // Question ranges per category
  const categoryRanges = {
    'Community and Support Networks': [1, 7],
    'Social and Cultural Learning': [8, 14],
    'Learning Preferences': [15, 21],
    'Motivation and Problem-Solving': [22, 28]
  };

  // compute readiness score
  const scores = Object.values(averages);
  const readinessScore = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;

  // accessibility flags
  const flags = ORDER.reduce((arr, cat) => {
    if (averages[cat] <= 2) arr.push(`High need in ${cat}`);
    return arr;
  }, []);

  // summary text per quadrant
  const quadrantText = {
    1: 'Strengths in structured environments, thrives with external supports, benefits from clear guidance.',
    2: 'Independent learner, prefers flexibility, values relational and self-directed learning.',
    3: 'Thrives in collaborative and community-based settings, enjoys open-ended discussions and shared learning.',
    4: 'High adaptability, strong problem-solving skills, balances structure with self-guided exploration.'
  };

  // analyze responses for custom tips
  const responseTips = ORDER.reduce((map, cat) => {
    const [min, max] = categoryRanges[cat];
    const qlist = responses.filter(r => {
      const num = parseInt(r.question_id.replace(/\D/g, ''), 10);
      return num >= min && num <= max;
    });
    const low = qlist.filter(r => r.response_value <= 2).map(r => r.question_id);
    const high = qlist.filter(r => r.response_value >= 4).map(r => r.question_id);
    const tips = [];
    if (low.length) tips.push(`You rated question(s) ${low.join(', ')} low (≤2); consider targeted support.`);
    if (high.length) tips.push(`You rated question(s) ${high.join(', ')} high (≥4); leverage these strengths.`);
    map[cat] = tips;
    return map;
  }, {});

  // compile summary entries
  const summaryData = ORDER.map(cat => {
    const x = coords[cat]?.x;
    const y = coords[cat]?.y;
    let quadrant = 1;
    if (x >= 3 && y >= 3) quadrant = 1;
    else if (x < 3 && y >= 3) quadrant = 2;
    else if (x < 3 && y < 3) quadrant = 3;
    else if (x >= 3 && y < 3) quadrant = 4;
    return {
      category: cat,
      quadrant,
      text: quadrantText[quadrant],
      tips: responseTips[cat]   
    };
  });

  // Navigation state
  const [view, setView] = useState('home');
  
  const handleSelect = (takerId) => {
    fetch(`/api/results/${takerId}/`)
      .then(res => res.ok ? res.json() : Promise.reject(res.statusText))
      .then(json => {
        setApiData({
          coords:               json.quadrant_coordinates,
          averages:             json.category_averages,
          responses:            json.responses  // if you included that
        });
        setHasSelection(true);
        setView('quadrant');
      })
      .catch(err => {
        console.error(err);
        alert("Failed to load that assessment");
      });
  };


  // Chart.js scatter
  const scatterData = 
  {
    datasets: [
      { label: 'Horizontal', type: 'line', data: [{ x:1, y:3 }, { x:5, y:3 }], borderColor:'#999', pointRadius:0, order:0 },
      { label: 'Vertical', type: 'line', data: [{ x:3, y:1 }, { x:3, y:5 }], borderColor:'#999', pointRadius:0, order:0 },
      { label: 'Quadrant', type: 'scatter', data: ORDER.map(cat => ({ x:coords[cat]?.x, y:coords[cat]?.y })), parsing:{ xAxisKey:'x', yAxisKey:'y' }, showLine:true, fill:false, borderColor:'#36a2eb', backgroundColor:'#36a2eb', pointRadius:6, tension:0.3, datalabels:{ align:'top', formatter:(_,ctx)=>ORDER[ctx.dataIndex], font:{ weight:'bold' }, color:'#333' }, order:1 }
    ]
  };
  const scatterOptions = {
    responsive:true,
    plugins:{ title:{ display:true, text:'Quadrant Overview' }, tooltip:{ callbacks:{ label:ctx=>{ if(ctx.dataset.type!=='scatter') return null; const idx=ctx.dataIndex; const cat=ORDER[idx]; const p=ctx.dataset.data[idx]; return `${cat}: (${p.x.toFixed(2)}, ${p.y.toFixed(2)})`; }}}, datalabels:{} },
    scales:{ x:{ type:'linear', min:1, max:5, title:{ display:true, text:'Independent ↔ High Support Needs', tooltip:'Independent ↔ High Support Needs' } }, y:{ min:1, max:5, title:{ display:true, text:'Natural Supports ↔ External Supports', tooltip:'Natural Supports ↔ External Supports' } } }
  };

  // Chart.js line
  const lineData = {
    labels: ORDER,
    datasets: [
      { label:'X Axis', data:ORDER.map(cat=>coords[cat]?.x), borderColor:'#4caf50', fill:false },
      { label:'Y Axis', data:ORDER.map(cat=>coords[cat]?.y), borderColor:'#ff6384', fill:false },
      { label:'Norm X', data:ORDER.map(()=>3), borderColor:'#999', borderDash:[5,5], fill:false },
      { label:'Norm Y', data:ORDER.map(()=>3), borderColor:'#666', borderDash:[5,5], fill:false }
    ]
  };
  const lineOptions = { responsive:true, plugins:{ title:{ display:true, text:'Axis Comparison' } }, scales:{ x:{ title:{ display:true, text:'Category' } }, y:{ min:1, max:5, title:{ display:true, text:'Score' } } } };

  // Chart.js pie
  const pieData = { labels:['Ready','Remaining'], datasets:[{ data:[readinessScore, 5-readinessScore], backgroundColor:['#4caf50','#e0e0e0'] }]
  };
  const pieOptions = { responsive:true, plugins:{ title:{ display:true, text:'Readiness Score' }, datalabels:{ display:true, formatter:val=>`${((val/5)*100).toFixed(0)}%`} } };

  // CSV export
  const exportCSV = () => {
    const rows = [['Category','X','Y'], ...ORDER.map(cat=>[cat, coords[cat]?.x, coords[cat]?.y])];
    const csv = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv], { type:'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download='assessment.csv'; a.click();
  };

  return (
    <div className="app-container">
      <div className="dashboard-layout">
        <aside className="sidebar">
          <nav className="nav-buttons">
            {[ 
              { key:'home',     label:'Home' },
              { key:'quadrant', label:'Quadrant' },
              { key:'compare', label:'Compare Axes' },
              { key:'slp', label:'Social vs Learning' },
              { key:'cm', label:'Community vs Motivation' },
              { key:'summary', label:'Summary' },
              { key:'settings', label:'Settings' },
            ].map(b=>(
              <button
                key={b.key}
                className={view===b.key ? 'active' : ''}
               onClick={b.action||(() => setView(b.key))}
                // ❌ disable everything but Home/Settings until selection
                disabled={!hasSelection && !['home','settings'].includes(b.key)}
              >
                {b.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-info">
            <section><h3>Readiness</h3><Pie data={pieData} options={pieOptions}/></section>
            <section><h3>Flags</h3><ul>{flags.map(f=><li key={f}>{f}</li>)}</ul></section>
            <section className="export-buttons"><button onClick={exportCSV}>Export CSV</button><button onClick={()=>window.print()}>Download PDF</button></section>
          </div>
        </aside>
        <main className="main-content">
          {view==='home'     && <Home onSelect={handleSelect} />}
           {view==='quadrant' && (
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  type="number"
                  dataKey="x"
                  domain={[1, 5]}
                  label={{ value: 'Dimension 1', position: 'insideBottom' }}
                  allowDataOverflow
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  domain={[1, 5]}
                  label={{ value: 'Dimension 2', angle: -90, position: 'insideLeft' }}
                  allowDataOverflow
                />
                {/* quadrant divider lines */}
                <ReferenceLine x={3} stroke="#999" strokeDasharray="5 5" />
                <ReferenceLine y={3} stroke="#999" strokeDasharray="5 5" />

                <ReScatter
                  name="Participant"
                  data={ORDER.map(cat => ({
                    x: coords[cat]?.x,
                    y: coords[cat]?.y,
                    category: cat
                  }))}
                  fill="var(--accent-color)"
                  shape="circle"
                />

                <ReTooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value, name, props) => {
                    const { payload } = props;
                    return [`(${payload.x.toFixed(2)}, ${payload.y.toFixed(2)})`, payload.category];
                  }}
                />
                <ReLegend verticalAlign="top" height={36} />
              </ScatterChart>
            </ResponsiveContainer>
          )}
          {view==='compare'  && <Line data={lineData} options={lineOptions}/>}          
          {view==='slp'      && <Line data={{ labels:['Dim 1','Dim 2'], datasets:[{ label:'Social', data:[coords[ORDER[1]]?.x, coords[ORDER[1]]?.y], borderColor:'#36a2eb', fill:false},{ label:'Learning', data:[coords[ORDER[2]]?.x, coords[ORDER[2]]?.y], borderColor:'#ff9f40', fill:false}] }} options={lineOptions}/>}  
          {view==='cm'       && <Line data={{ labels:['Dim 1','Dim 2'], datasets:[{ label:'Community', data:[coords[ORDER[0]]?.x, coords[ORDER[0]]?.y], borderColor:'#9966ff', fill:false},{ label:'Motivation', data:[coords[ORDER[3]]?.x, coords[ORDER[3]]?.y], borderColor:'#ff6384', fill:false}] }} options={lineOptions}/>}  
          {view === 'summary' && (
  <section className="summary-section">
    <h2>Summary Interpretation</h2>

    {/* show any global flags */}
    {flags.length > 0 && (
      <div className="flags-panel">
        <h3>Accessibility Flags</h3>
        <ul className="flags-list">
          {flags.map(flag => <li key={flag}>⚠️ {flag}</li>)}
        </ul>
      </div>
    )}

    {/* per‑category summaries + tips */}
    {summaryData.map(item => (
      <article key={item.category} className="summary-article">
        <h3>{item.category} (Quadrant {item.quadrant})</h3>
        <p>{item.text}</p>

        {item.tips.length > 0 && (
          <ul className="response-tips">
            {item.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        )}
      </article>
    ))}
  </section>
)}


          {view === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  );
}


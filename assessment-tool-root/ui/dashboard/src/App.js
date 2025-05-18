// ui/dashboard/src/App.jsx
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
import { Scatter, Line, Pie } from 'react-chartjs-2';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import zoomPlugin from 'chartjs-plugin-zoom';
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

// register Chart.js components + plugins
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

// Helper component for dynamic alt-text and read-aloud
function GraphWithDescription({ viewKey, describe, children }) {
  const [showDesc, setShowDesc] = useState(false);
  const desc = describe(viewKey);

  useEffect(() => setShowDesc(false), [viewKey]);

  const readDescription = () => {
    if (window.speechSynthesis) {
      const utter = new SpeechSynthesisUtterance(desc);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } else {
      alert('Speech synthesis not supported');
    }
  };

  return (
    <>
      {children}
      <div className="description-toggle">
        <button onClick={() => setShowDesc(v => !v)}>
          {showDesc ? 'Hide description' : 'Show description'}
        </button>
        {showDesc && (
          <div className="description-text">
            <p role="region" aria-live="polite">{desc}</p>
            <button onClick={readDescription}>🔊 Read description</button>
          </div>
        )}
      </div>
    </>
  );
}

// Magnifier overlay that follows cursor
function Magnifier({ containerRef, zoomLevel = 2, size = 200 }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const half = size / 2;
  const outerStyle = {
    position: 'fixed',
    top: pos.y - half,
    left: pos.x - half,
    width: size,
    height: size,
    pointerEvents: 'none',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid rgba(0,0,0,0.3)',
    zIndex: 1000
  };
  const innerStyle = {
    position: 'relative',
    transform: `scale(${zoomLevel}) translate(${-pos.x + half}px, ${-pos.y + half}px)`,
    transformOrigin: 'top left'
  };

  return (
    <div style={outerStyle}>
      <div style={innerStyle}>
        {containerRef.current && (
          <div
            dangerouslySetInnerHTML={{ __html: containerRef.current.innerHTML }}
            style={{ width: '100vw', height: '100vh', pointerEvents: 'none' }}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  const appRef = useRef(null);
  const [apiData, setApiData]           = useState(window.assessmentData || {});
  const [hasSelection, setHasSelection] = useState(false);
  const [zoomEnabled, setZoomEnabled]   = useState(false);

  const { coords = {}, averages = {}, responses = [] } =
    hasSelection ? apiData : (window.assessmentData || {});

  const ORDER = [
    'Community and Support Networks',
    'Social and Cultural Learning',
    'Learning Preferences',
    'Motivation and Problem-Solving'
  ];

  const categoryRanges = {
    'Community and Support Networks': [1, 7],
    'Social and Cultural Learning':    [8, 14],
    'Learning Preferences':            [15, 21],
    'Motivation and Problem-Solving':  [22, 28]
  };

  // readiness score
  const scores = Object.values(averages);
  const readinessScore = scores.length
    ? scores.reduce((a, b) => a + b, 0) / scores.length
    : 0;

  // accessibility flags
  const flags = ORDER.filter(cat => averages[cat] <= 2)
    .map(cat => `High need in ${cat}`);

  // custom tips per category
  const responseTips = ORDER.reduce((map, cat) => {
    const [min, max] = categoryRanges[cat];
    const qlist = responses.filter(r => {
      const num = parseInt(r.question_id.replace(/\D/g, ''), 10);
      return num >= min && num <= max;
    });
    const low  = qlist.filter(r => r.response_value <= 2).map(r => r.question_id);
    const high = qlist.filter(r => r.response_value >= 4).map(r => r.question_id);
    const tips = [];
    if (low.length)  tips.push(`You rated question(s) ${low.join(', ')} low (≤2); consider targeted support.`);
    if (high.length) tips.push(`You rated question(s) ${high.join(', ')} high (≥4); leverage these strengths.`);
    map[cat] = tips;
    return map;
  }, {});

  // summary text per quadrant
  const quadrantText = {
    1: 'Strengths in structured environments, thrives with external supports, benefits from clear guidance.',
    2: 'Independent learner, prefers flexibility, values relational and self-directed learning.',
    3: 'Thrives in collaborative and community-based settings, enjoys open-ended discussions and shared learning.',
    4: 'High adaptability, strong problem-solving skills, balances structure with self-guided exploration.'
  };

  const summaryData = ORDER.map(cat => {
    const x = coords[cat]?.x;
    const y = coords[cat]?.y;
    let q = 1;
    if      (x <  3 && y <  3) q = 3;
    else if (x <  3 && y >= 3) q = 2;
    else if (x >= 3 && y <  3) q = 4;
    return {
      category: cat,
      quadrant: q,
      text: quadrantText[q],
      tips: responseTips[cat]
    };
  });

  // dynamic alt-text generator
  function describe(viewKey) {
    switch(viewKey) {
      case 'quadrant':
        return 'Scatter plot showing each category’s position: ' +
          ORDER.map(cat => {
            const x = coords[cat]?.x?.toFixed(2) ?? 'N/A';
            const y = coords[cat]?.y?.toFixed(2) ?? 'N/A';
            return `${cat} at (${x}, ${y})`;
          }).join('; ');
      case 'compare':
        return 'Line chart comparing X and Y axis scores: ' +
          ORDER.map(cat => {
            const x = coords[cat]?.x?.toFixed(2) ?? 'N/A';
            const y = coords[cat]?.y?.toFixed(2) ?? 'N/A';
            return `${cat} X=${x}, Y=${y}`;
          }).join('; ');
      case 'slp':
        return 'Social vs Learning: Social at (' + coords[ORDER[1]]?.x.toFixed(2) + ', ' + coords[ORDER[1]]?.y.toFixed(2) + '); Learning at (' + coords[ORDER[2]]?.x.toFixed(2) + ', ' + coords[ORDER[2]]?.y.toFixed(2) + ').';
      case 'cm':
        return 'Community vs Motivation: Community at (' + coords[ORDER[0]]?.x.toFixed(2) + ', ' + coords[ORDER[0]]?.y.toFixed(2) + '); Motivation at (' + coords[ORDER[3]]?.x.toFixed(2) + ', ' + coords[ORDER[3]]?.y.toFixed(2) + ').';
      case 'pie':
        return `Readiness pie chart: ${((readinessScore/5)*100).toFixed(0)}% ready`;
      default:
        return '';
    }
  }

  // navigation & selection
  const [view, setView] = useState('home');
  const handleSelect = id => {
    fetch(`/api/results/${id}/`)
      .then(res => res.ok ? res.json() : Promise.reject(res.statusText))
      .then(json => {
        setApiData({ coords: json.quadrant_coordinates, averages: json.category_averages, responses: json.responses || [] });
        setHasSelection(true);
        setView('quadrant');
      })
      .catch(() => alert('Failed to load assessment'));
  };

  // datasets + options
  const scatterData = {
    datasets: [
      { label:'Horz', type:'line', data:[{x:1,y:3},{x:5,y:3}], borderColor:'#999', pointRadius:0, order:0 },
      { label:'Vert', type:'line', data:[{x:3,y:1},{x:3,y:5}], borderColor:'#999', pointRadius:0, order:0 },
      {
        label:'Quadrant',
        type:'scatter',
        data: ORDER.map(cat => ({ x:coords[cat]?.x, y:coords[cat]?.y })),
        parsing:{ xAxisKey:'x', yAxisKey:'y' },
        showLine:true,
        fill:false,
        borderColor:'#36a2eb',
        pointRadius:6,
        tension:0.3,
        datalabels:{ align:'top', formatter:(_,ctx)=>ORDER[ctx.dataIndex], font:{weight:'bold'}, color:'#333' },
        order:1
      }
    ]
  };
  const scatterOptions = {
    responsive:true,
    plugins:{
      title:{ display:true, text:'Assessment Overview' },
      tooltip:{ callbacks:{ label:ctx => {
        if(ctx.dataset.type!=='scatter') return;
        const p = ctx.dataset.data[ctx.dataIndex];
        return `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`;
      }}},
      zoom:{ pan:{ enabled: zoomEnabled, mode:'xy' }, zoom:{ wheel:{enabled:zoomEnabled}, pinch:{enabled:zoomEnabled}, mode:'xy' } }
    },
    scales:{
      x:{ type:'linear', min:1, max:5, title:{ display:true, text:'X-Axis' } },
      y:{ min:1, max:5, title:{ display:true, text:'Y-Axis' } }
    }
  };

  const lineData = {
    labels: ORDER,
    datasets:[
      { label:'X Axis', data:ORDER.map(cat=>coords[cat]?.x), borderColor:'#4caf50', fill:false },
      { label:'Y Axis', data:ORDER.map(cat=>coords[cat]?.y), borderColor:'#ff6384', fill:false },
      { label:'Norm X', data:ORDER.map(()=>3), borderColor:'#999', borderDash:[5,5], fill:false },
      { label:'Norm Y', data:ORDER.map(()=>3), borderColor:'#666', borderDash:[5,5], fill:false }
    ]
  };
  const lineOptions = {
    responsive:true,
    plugins:{
      title:{ display:true, text:'Category Comparison' },
      zoom:{ pan:{ enabled: zoomEnabled, mode:'x' }, zoom:{ wheel:{enabled:zoomEnabled}, pinch:{enabled:zoomEnabled}, mode:'x' } }
    },
    scales:{ x:{ title:{ display:true, text:'Categories' }}, y:{ min:1, max:5, title:{ display:true, text:'Scores' } } }
  };

  const slpData = { labels:['Social and Cultural Learning','Learning Preferences'], datasets:[ { label:'Social', data:[coords[ORDER[1]]?.x, coords[ORDER[1]]?.y], borderColor:'#36a2eb', fill:false }, { label:'Learning', data:[coords[ORDER[2]]?.x, coords[ORDER[2]]?.y], borderColor:'#ff9f40', fill:false } ] };
  const cmData  = { labels:['Community and Support Networks','Motivation and Problem-Solving'], datasets:[ { label:'Community', data:[coords[ORDER[0]]?.x, coords[ORDER[0]]?.y], borderColor:'#9966ff', fill:false }, { label:'Motivation', data:[coords[ORDER[3]]?.x, coords[ORDER[3]]?.y], borderColor:'#ff6384', fill:false } ] };

  const pieData = { labels:['Strengths','Weaknesses'], datasets:[{ data:[readinessScore,5-readinessScore], backgroundColor:['#4caf50','#e0e0e0'], borderColor:['#ffffff','#ffffff'], borderWidth:2 }] };
  const pieOptions = { responsive:true, plugins:{ title:{ display:true, text:'Total Assessment Score', color:'#333', font:{ size:18, weight:'bold' } }, legend:{ labels:{ color:'#333', font:{ size:14, weight:'bold' } } }, datalabels:{ display:true, formatter:value=>`${Math.round((value/5)*100)}%`, color:context=>context.dataset.backgroundColor[context.dataIndex]==='#4caf50'?'#ffffff':'#000000', font:{ size:16, weight:'bold' }, anchor:'center', align:'center' } } };

  const exportCSV = () => {
    const rows = [['Category','X','Y'], ...ORDER.map(cat=>[cat, coords[cat]?.x, coords[cat]?.y])];
    const csv  = rows.map(r=>r.join(',')).join('\n');
    const blob = new Blob([csv], { type:'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = 'assessment.csv';
    a.click();
  };

  return (
    <div className="app-container" ref={appRef}>
      <div className="dashboard-layout">
        <aside className="sidebar">
          <nav className="nav-buttons">
            {[
              {key:'home',     label:'Home'},
              {key:'quadrant', label:'Quadrant'},
              {key:'compare',  label:'Compare Axes'},
              {key:'slp',      label:'Social vs Learning'},
              {key:'cm',       label:'Community vs Motivation'},
              {key:'summary',  label:'Summary'},
              {key:'settings', label:'Settings'}
            ].map(b=>(
              <button
                key={b.key}
                className={view===b.key ? 'active' : ''}
                onClick={() => setView(b.key)}
                disabled={!hasSelection && !['home','settings'].includes(b.key)}
              >{b.label}</button>
            ))}
          </nav>

          {/* 🔍 Magnifier toggle */}
          <button
            className={`magnifier-button ${zoomEnabled ? 'active' : ''}`}
            onClick={() => setZoomEnabled(z=>!z)}
          >
            {zoomEnabled ? '🔍– Magnifier Off' : '🔍+ Magnifier On'}
          </button>

          <div className="sidebar-info">
            <section>
              <h3>Readiness</h3>
              <Pie
                data={pieData}
                options={pieOptions}
                role="img"
                aria-label={describe('pie')}
              />
            </section>
            <section>
              <h3>Save Assessment</h3>
              <ul>{flags.map(f=><li key={f}>{f}</li>)}</ul>
            </section>
            <section className="export-buttons">
              <button onClick={exportCSV}>Export CSV</button>
              <button onClick={()=>window.print()}>Download PDF</button>
            </section>
          </div>
        </aside>

        <main className="main-content">
          {view==='home' && <Home onSelect={handleSelect}/>}          
          {view==='quadrant' && (
            <GraphWithDescription viewKey="quadrant" describe={describe}>
              <Scatter data={scatterData} options={scatterOptions} role="img" aria-label={describe('quadrant')} />
            </GraphWithDescription>
          )}
          {view==='compare' && (
            <GraphWithDescription viewKey="compare" describe={describe}>
              <Line data={lineData} options={lineOptions} role="img" aria-label={describe('compare')} />
            </GraphWithDescription>
          )}
          {view==='slp' && (
            <GraphWithDescription viewKey="slp" describe={describe}>
              <Line data={slpData} options={lineOptions} role="img" aria-label={describe('slp')} />
            </GraphWithDescription>
          )}
          {view==='cm' && (
            <GraphWithDescription viewKey="cm" describe={describe}>
              <Line data={cmData} options={lineOptions} role="img" aria-label={describe('cm')} />
            </GraphWithDescription>
          )}
          {view==='summary' && (
            <section className="summary-section">
              <h2>Summary Interpretation</h2>
              {flags.length>0 && (
                <div className="flags-panel">
                  <h3>Accessibility Flags</h3>
                  <ul className="flags-list">
                    {flags.map(f=><li key={f}>⚠️ {f}</li>)}</ul>
                </div>
              )}
              {summaryData.map(item=>(
                <article key={item.category} className="summary-article">
                  <h3>{item.category} (Quadrant {item.quadrant})</h3>
                  <p>{item.text}</p>
                  {item.tips.length>0 && <ul className="response-tips">{item.tips.map((tip,i)=><li key={i}>{tip}</li>)}</ul>}
                </article>
              ))}
            </section>
          )}
          {view==='settings' && <Settings/>}
        </main>
      </div>
       {zoomEnabled && (
      <Magnifier
        containerRef={appRef}
        zoomLevel={2}
        size={200}
      />
    )}   
    </div>
  );
}



// ui/dashboard/src/pages/SummaryPage.jsx
import React, { useMemo } from 'react';
import { classifyImpact, impactBadgeStyle } from '../utils/impact';

/**
 * Props:
 *  - summaryData: array from backend (works with both your shapes)
 *  - coords: { [categoryName]: { x:number, y:number } }
 *  - averages: { [categoryName]: number }  // 1..4 — used as the "Score"
 */
export default function SummaryPage({ summaryData = [], coords = {}, averages = {} }) {
  const byNameCoords = coords && typeof coords === 'object' ? coords : {};
  const byNameAvg    = averages && typeof averages === 'object' ? averages : {};

  const rows = useMemo(() => {
    const list = Array.isArray(summaryData) ? summaryData : [];
    return list.map((item, i) => {
      const name = item.category || item.name || `Category ${i + 1}`;

      // (x,y) for impact
      const p = byNameCoords[name] || {};
      const x = Number.isFinite(p.x) ? p.x : null;
      const y = Number.isFinite(p.y) ? p.y : null;
      const impact = classifyImpact(x, y);

      // Score (1..4): prefer item.average if present, else fall back to category_averages[name]
      const score =
        Number.isFinite(item.average) ? item.average :
        Number.isFinite(byNameAvg[name]) ? byNameAvg[name] :
        undefined;

      // Optional extras if provided by backend
      const level    = item.level;
      const quadrant = item.quadrant;
      const interp   = item.interpretation;

      const lowQs  = Array.isArray(item.lowQuestions)  ? item.lowQuestions  : [];
      const highQs = Array.isArray(item.highQuestions) ? item.highQuestions : [];

      const recs = Array.isArray(item.recommendations)
        ? item.recommendations
        : (item.recommendation ? [item.recommendation] : []);

      return { name, x, y, impact, score, level, quadrant, interp, lowQs, highQs, recs };
    });
  }, [summaryData, byNameCoords, byNameAvg]);

  if (!rows.length) return <p>No summary data available.</p>;

  return (
    <>
      <div className="summary-grid" style={{ display:'grid', gap:16 }}>
        {rows.map((cat, i) => (
          <div key={`${cat.name}-${i}`} className="category-card" style={{ background:'#fff', border:'1px solid #e5e7eb', borderRadius:12, padding:16 }}>
            <h2 style={{ margin:0, display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
              {cat.name}

              {/* Score badge (1..4) */}
              {Number.isFinite(cat.score) && (
                <span
                  title="Average score (1–4)"
                  style={{ display:'inline-block', padding:'2px 8px', borderRadius:999, fontSize:12, fontWeight:600, color:'#1f2937', background:'#f3f4f6', border:'1px solid #e5e7eb' }}
                >
                  Score {cat.score.toFixed(2)}/4
                </span>
              )}

              {/* Optional level badge (if backend provides .level) */}
              {typeof cat.level === 'number' && (
                <span className="level-badge" style={{ background:'#eef2ff', color:'#1d3fbf', padding:'2px 8px', borderRadius:999, fontSize:12, fontWeight:600 }}>
                  Level {cat.level}
                </span>
              )}

              {/* Impact badge (derived from (x,y)) */}
              <span style={impactBadgeStyle(cat.impact)}>{cat.impact}</span>
            </h2>

            <div className="meta" style={{ margin:'6px 0 10px', color:'#374151', fontSize:14 }}>
              {(cat.x != null && cat.y != null) && (
                <span><strong>Point:</strong> ({cat.x.toFixed(2)}, {cat.y.toFixed(2)})</span>
              )}
              {cat.quadrant && <span style={{ marginLeft:12 }}><strong>Quadrant:</strong> {cat.quadrant}</span>}
            </div>

            {cat.interp && <p style={{ marginTop:4 }}>{cat.interp}</p>}

            {cat.lowQs.length > 0 && (
              <p><strong>Low (≤2):</strong> {cat.lowQs.join(', ')}</p>
            )}
            {cat.highQs.length > 0 && (
              <p><strong>High (≥4):</strong> {cat.highQs.join(', ')}</p>
            )}

            <div>
              <strong>Recommendations:</strong>
              {cat.recs.length ? (
                <ul style={{ marginTop:6 }}>
                  {cat.recs.map((r, idx) => <li key={idx}>{r}</li>)}
                </ul>
              ) : (
                <div className="meta" style={{ color:'#6b7280' }}>No recommendations for this level.</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ---------- Badge Legend (explains how badges are assigned) ---------- */}
      <section
        aria-label="Badge Legend"
        style={{
          marginTop: 16,
          background:'#fff',
          border:'1px solid #e5e7eb',
          borderRadius:12,
          padding:16
        }}
      >
        <h3 style={{ marginTop:0, marginBottom:8 }}>Badge Legend</h3>

        {/* Impact legend */}
        <div style={{ marginBottom: 10 }}>
          <h4 style={{ margin:'0 0 6px 0' }}>Impact (derived from coordinates)</h4>
          <p style={{ margin:'0 0 8px 0', color:'#374151', fontSize:14 }}>
            Impact is based on how far a category’s point <code>(x,y)</code> is from the center on a 1–4 scale.
            We compute a normalized distance (0–1) and map it as:
          </p>
          <ul style={{ margin:0, paddingLeft:18 }}>
            <li>
              <span style={impactBadgeStyle('High Impact')}>High Impact</span> — normalized distance &gt; 0.75
            </li>
            <li>
              <span style={impactBadgeStyle('Moderate Impact')}>Moderate Impact</span> — normalized distance &gt; 0.50
            </li>
            <li>
              <span style={impactBadgeStyle('Low Impact')}>Low Impact</span> — normalized distance &gt; 0.25
            </li>
            <li>
              <span style={impactBadgeStyle('Minimal Impact')}>Minimal Impact</span> — normalized distance ≤ 0.25
            </li>
          </ul>
          <p style={{ margin:'8px 0 0 0', color:'#6b7280', fontSize:13 }}>
            Note: the normalized distance is calculated from the category’s coordinates. Higher distance from the center indicates stronger deviation/impact.
          </p>
        </div>

        {/* Score legend */}
        <div style={{ marginBottom: 10 }}>
          <h4 style={{ margin:'0 0 6px 0' }}>Score (average)</h4>
          <p style={{ margin:'0 0 8px 0', color:'#374151', fontSize:14 }}>
            The <strong>Score</strong> badge shows the category’s average on a 1–4 scale (e.g., <code>Score 3.25/4</code>).
            It’s independent of the Impact badge.
          </p>
        </div>
      </section>
    </>
  );
}


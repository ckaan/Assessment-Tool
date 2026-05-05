// src/utils/impact.js
const CENTER = 2.5;                            // midpoint of 1–4 scale
const MAX_DIST = Math.sqrt(1.5 ** 2 + 1.5 ** 2); // ≈2.1213 (farthest from center)

/** Returns: 'High Impact' | 'Moderate Impact' | 'Low Impact' | 'Minimal Impact' | 'No data' */
export function classifyImpact(x, y) {
  const xn = Number.isFinite(x) ? x : null;
  const yn = Number.isFinite(y) ? y : null;
  if (xn == null || yn == null) return 'No data';
  const dx = xn - CENTER, dy = yn - CENTER;
  const norm = Math.sqrt(dx*dx + dy*dy) / MAX_DIST; // 0..1
  if (norm > 0.75) return 'High Impact';
  if (norm > 0.5)  return 'Moderate Impact';
  if (norm > 0.25) return 'Low Impact';
  return 'Minimal Impact';
}

export function impactBadgeStyle(label) {
  const base = { display:'inline-block', padding:'2px 8px', borderRadius:999, fontSize:12, fontWeight:600 };
  switch (label) {
    case 'High Impact':     return { ...base, color:'#991b1b', background:'#fee2e2', border:'1px solid #fecaca' };
    case 'Moderate Impact': return { ...base, color:'#92400e', background:'#fef3c7', border:'1px solid #fde68a' };
    case 'Low Impact':      return { ...base, color:'#065f46', background:'#d1fae5', border:'1px solid #a7f3d0' };
    case 'Minimal Impact':  return { ...base, color:'#1f2937', background:'#e5e7eb', border:'1px solid #d1d5db' };
    default:                return { ...base, color:'#6b7280', background:'#f3f4f6', border:'1px solid #e5e7eb' };
  }
}


// ui/dashboard/src/components/ImpactBadge.jsx
import React from 'react';

function styleFor(level) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '2px 10px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 700,
    marginLeft: 8,
    lineHeight: 1.6,
    border: '1px solid',
    userSelect: 'none'
  };
  switch (level) {
    case 'high':
      return { ...base, background: '#FEF2F2', color: '#B91C1C', borderColor: '#FCA5A5' };
    case 'moderate':
      return { ...base, background: '#FFF7ED', color: '#B45309', borderColor: '#FDBA74' };
    case 'low':
      return { ...base, background: '#ECFDF5', color: '#065F46', borderColor: '#6EE7B7' };
    case 'minimal':
      return { ...base, background: '#EFF6FF', color: '#1D4ED8', borderColor: '#93C5FD' };
    default:
      return { ...base, background: '#F3F4F6', color: '#374151', borderColor: '#E5E7EB' };
  }
}

export default function ImpactBadge({ levelKey = 'unknown', label, score = null }) {
  return (
    <span style={styleFor(levelKey)} aria-label={`Impact: ${label}${score != null ? `, score ${score}` : ''}`}>
      {label}{score != null ? <span style={{ opacity: 0.75, fontWeight: 600 }}>• {score}</span> : null}
    </span>
  );
}


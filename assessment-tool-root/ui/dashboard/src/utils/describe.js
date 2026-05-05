// src/utils/describe.js
import { ORDER as ORDER_RAW } from './constants';

const FALLBACK_ORDER = [
  'Community and Support Networks',
  'Social and Cultural Learning',
  'Learning Preferences',
  'Motivation and Problem-Solving',
];
const ORDER = Array.isArray(ORDER_RAW) && ORDER_RAW.length ? ORDER_RAW : FALLBACK_ORDER;

const asNum = (v) => (typeof v === 'number' ? v : null);
const fmt   = (v, d = 2) => (asNum(v) !== null ? asNum(v).toFixed(d) : 'N/A');

function safeCoords(coords = {}, cat) {
  const c = coords?.[cat] || {};
  return { x: asNum(c.x), y: asNum(c.y) };
}

function pairText(coords, label) {
  const { x, y } = safeCoords(coords, label);
  return `${label} at (${fmt(x)}, ${fmt(y)})`;
}

export function describe(viewKey, coords = {}, readinessScore = 0) {
  const key = String(viewKey || '');

  if (key === 'quadrant') {
    const parts = ORDER.map((cat) => pairText(coords, cat));
    return `Scatter plot showing each category’s position: ${parts.join('; ')}.`;
  }

  if (key === 'compare') {
    const parts = ORDER.map((cat) => {
      const { x, y } = safeCoords(coords, cat);
      return `${cat} X=${fmt(x)}, Y=${fmt(y)}`;
    });
    return `Line chart comparing X and Y axis scores: ${parts.join('; ')}.`;
  }

  if (key === 'slp') {
    const social   = ORDER.find(c => /social/i.test(c)) || ORDER[1] || FALLBACK_ORDER[1];
    const learning = ORDER.find(c => /learning preferences/i.test(c)) || ORDER[2] || FALLBACK_ORDER[2];
    return `Social vs Learning: ${pairText(coords, social)}; ${pairText(coords, learning)}.`;
  }

  if (key === 'cm') {
    const comm = ORDER.find(c => /community/i.test(c)) || ORDER[0] || FALLBACK_ORDER[0];
    const mot  = ORDER.find(c => /motivation/i.test(c)) || ORDER[3] || FALLBACK_ORDER[3];
    return `Community vs Motivation: ${pairText(coords, comm)}; ${pairText(coords, mot)}.`;
  }

  if (key === 'pie') {
    const pct = Math.max(0, Math.min(100, (Number(readinessScore) / 5) * 100));
    return `Readiness pie chart: ${Math.round(pct)}% ready.`;
  }

  return '';
}

export default describe;



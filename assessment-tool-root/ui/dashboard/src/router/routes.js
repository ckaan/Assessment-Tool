// Base where the admin SPA is mounted
export const ADMIN_BASE = '/admin/assessment/assessmenttaker';

// Left-nav items
export const NAV_ITEMS = [
  { key: 'choose',   label: 'Home' },
  { key: 'quadrant', label: 'Quadrant' },
  { key: 'compare',  label: 'Compare Axes' },
  { key: 'summary',  label: 'Summary' },
  { key: 'settings', label: 'Settings' }, // ← standalone (no :takerId)
];

// Map view keys to final path segment for taker-scoped views
const SEG = { quadrant: 'quadrant', compare: 'compare', summary: 'summary' };

export const pathFor = (viewKey, takerId) => {
  if (viewKey === 'choose')   return `${ADMIN_BASE}/choose`;
  if (viewKey === 'settings') return `${ADMIN_BASE}/settings`; // ← no takerId
  if (!takerId)               return `${ADMIN_BASE}/choose`;
  return `${ADMIN_BASE}/${takerId}/${SEG[viewKey] || 'quadrant'}`;
};

// produce both with and without trailing slash (helps when server appends/omits)
export const withSlashVariants = (base) => {
  const noSlash = String(base || '').replace(/\/+$/, '');
  return [noSlash, `${noSlash}/`];
};


import { ORDER } from './constants';

export function describe(viewKey, coords, readinessScore) {
  switch (viewKey) {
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
      return `Social vs Learning: Social at (${coords[ORDER[1]]?.x.toFixed(2)}, ${coords[ORDER[1]]?.y.toFixed(2)}); Learning at (${coords[ORDER[2]]?.x.toFixed(2)}, ${coords[ORDER[2]]?.y.toFixed(2)}).`;
    case 'cm':
      return `Community vs Motivation: Community at (${coords[ORDER[0]]?.x.toFixed(2)}, ${coords[ORDER[0]]?.y.toFixed(2)}); Motivation at (${coords[ORDER[3]]?.x.toFixed(2)}, ${coords[ORDER[3]]?.y.toFixed(2)}).`;
    case 'pie':
      return `Readiness pie chart: ${((readinessScore / 5) * 100).toFixed(0)}% ready`;
    default:
      return '';
  }
}

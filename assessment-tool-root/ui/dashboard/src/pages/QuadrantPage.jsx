// src/QuadrantPage.jsx
import React from 'react';
import { Scatter } from 'react-chartjs-2';
import GraphWithDescription from '../components/GraphWithDescription';
import { ORDER } from '../utils/constants';

export default function QuadrantPage({ coords, describe, zoomEnabled }) {
  const scatterData = {
    datasets: [
      { label: 'Horz', type: 'line', data: [{ x: 1, y: 3 }, { x: 5, y: 3 }], borderColor: '#999', pointRadius: 0, order: 0 },
      { label: 'Vert', type: 'line', data: [{ x: 3, y: 1 }, { x: 3, y: 5 }], borderColor: '#999', pointRadius: 0, order: 0 },
      {
        label: 'Quadrant',
        type: 'scatter',
        data: ORDER.map(cat => ({ x: coords[cat]?.x, y: coords[cat]?.y })),
        parsing: { xAxisKey: 'x', yAxisKey: 'y' },
        showLine: false,
        pointRadius: 6,
        datalabels: {
          align: 'top',
          formatter: (_, ctx) => ORDER[ctx.dataIndex],
          font: { weight: 'bold' }
        },
        order: 1
      }
    ]
  };

  const scatterOptions = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Assessment Overview' },
      zoom: {
        pan:   { enabled: zoomEnabled, mode: 'xy' },
        zoom:  { wheel: { enabled: zoomEnabled }, pinch: { enabled: zoomEnabled }, mode: 'xy' }
      }
    },
    scales: {
      x: { type: 'linear', min: 1, max: 5, title: { display: true, text: 'X‑Axis' } },
      y: { min: 1, max: 5, title: { display: true, text: 'Y‑Axis' } }
    }
  };

  return (
    <GraphWithDescription viewKey="quadrant" describe={describe}>
      <Scatter
        data={scatterData}
        options={scatterOptions}
        role="img"
        aria-label={describe('quadrant')}
      />
    </GraphWithDescription>
  );
}

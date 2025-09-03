// src/CompareAxesPage.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import GraphWithDescription from '../components/GraphWithDescription';
import { ORDER } from '../utils/constants';

export default function CompareAxesPage({ coords, describe, zoomEnabled }) {
  const data = {
    labels: ORDER,
    datasets: [
      { label: 'X Axis', data: ORDER.map(cat => coords[cat]?.x), fill: false },
      { label: 'Y Axis', data: ORDER.map(cat => coords[cat]?.y), fill: false },
      { label: 'Norm X', data: ORDER.map(() => 3), borderDash: [5,5], fill: false },
      { label: 'Norm Y', data: ORDER.map(() => 3), borderDash: [5,5], fill: false }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Category Comparison' },
      zoom: {
        pan:  { enabled: zoomEnabled, mode: 'x' },
        zoom: { wheel: { enabled: zoomEnabled }, mode: 'x' }
      }
    },
    scales: {
      x: { title: { display: true, text: 'Categories' } },
      y: { min: 1, max: 5 }
    }
  };

  return (
    <GraphWithDescription viewKey="compare" describe={describe}>
      <Line
        data={data}
        options={options}
        role="img"
        aria-label={describe('compare')}
      />
    </GraphWithDescription>
  );
}

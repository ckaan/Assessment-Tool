// src/CommunityVsMotivationPage.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import GraphWithDescription from '../components/GraphWithDescription';
import { ORDER } from '../utils/constants';

export default function CommunityVsMotivationPage({ coords, describe, zoomEnabled }) {
  const data = {
    labels: ['Community and Support Networks', 'Motivation and Problem‑Solving'],
    datasets: [
      {
        label: 'Community',
        data: [coords[ORDER[0]]?.x, coords[ORDER[0]]?.y],
        fill: false
      },
      {
        label: 'Motivation',
        data: [coords[ORDER[3]]?.x, coords[ORDER[3]]?.y],
        fill: false
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Community vs Motivation' },
      zoom: {
        pan:  { enabled: zoomEnabled, mode: 'xy' },
        zoom: { wheel: { enabled: zoomEnabled }, mode: 'xy' }
      }
    }
  };

  return (
    <GraphWithDescription viewKey="cm" describe={describe}>
      <Line
        data={data}
        options={options}
        role="img"
        aria-label={describe('cm')}
      />
    </GraphWithDescription>
  );
}

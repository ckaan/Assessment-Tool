// src/pages/SocialVsLearningPage.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import GraphWithDescription from '../components/GraphWithDescription.jsx';
import { ORDER } from '../utils/constants';

export default function SocialVsLearningPage({ coords, describe, zoomEnabled }) {
  const data = {
    labels: ['Social and Cultural Learning', 'Learning Preferences'],
    datasets: [
      { label: 'Social', data: [coords[ORDER[1]]?.x, coords[ORDER[1]]?.y], fill: false },
      { label: 'Learning', data: [coords[ORDER[2]]?.x, coords[ORDER[2]]?.y], fill: false }
    ]
  };
  const options = {
    responsive: true,
    plugins: {
      title:{ display:true, text:'Social vs Learning' },
      zoom:{ pan:{enabled:zoomEnabled,mode:'xy'}, zoom:{wheel:{enabled:zoomEnabled},mode:'xy'} }
    }
  };

  return (
    <GraphWithDescription viewKey="slp" describe={describe}>
      <Line data={data} options={options} role="img" aria-label={describe('slp')} />
    </GraphWithDescription>
  );
}

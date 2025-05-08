// src/ui/dashboard/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import QuadrantOverview from './QuadrantOverview';
import CategoryChart from './CategoryChart';

const CATEGORIES = [
  'Community and Support Networks',
  'Social and Cultural Learning',
  'Learning Preferences',
  'Motivation and Problem-Solving'
];

export default function Dashboard() {
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/results/1/')
      .then(res => setCoords(res.data.quadrant_coordinates))
      .catch(console.error);
  }, []);

  if (!coords) return <p>Loading…</p>;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2rem',
      padding: '1rem'
    }}>
      {/* Full quadrant overview */}
      <div>
        <QuadrantOverview coords={coords} />
      </div>

      {/* Four category charts in a 2×2 grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {CATEGORIES.map(cat => (
          <div key={cat}>
            <h4 style={{ textAlign: 'center' }}>{cat}</h4>
            <CategoryChart name={cat} point={coords[cat]} />
          </div>
        ))}
      </div>
    </div>
  );
}


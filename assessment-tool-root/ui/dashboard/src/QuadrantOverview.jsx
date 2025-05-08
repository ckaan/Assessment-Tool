// src/ui/dashboard/QuadrantOverview.jsx
import { ComposedChart, CartesianGrid, XAxis, YAxis, Tooltip, Scatter, Line } from 'recharts';

const ORDER = [
  'Community and Support Networks',
  'Social and Cultural Learning',
  'Learning Preferences',
  'Motivation and Problem-Solving'
];

export default function QuadrantOverview({ coords }) {
  // build data + close the loop
  const data = ORDER.map(cat => ({
    category: cat,
    x: coords[cat].x,
    y: coords[cat].y,
  })).concat([{ 
    category: ORDER[0], 
    x: coords[ORDER[0]].x, 
    y: coords[ORDER[0]].y 
  }]);

  return (
    <ComposedChart
      width={600}
      height={400}
      data={data}
      margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis 
        type="number" dataKey="x" domain={[1, 5]} 
        label={{ value: 'X Axis', position: 'insideBottomRight', offset: -10 }}
      />
      <YAxis 
        type="number" dataKey="y" domain={[1, 5]} 
        label={{ value: 'Y Axis', angle: -90, position: 'insideLeft' }}
      />
      <Tooltip />
      <Scatter data={data} fill="#8884d8" />
      <Line
        type="monotone"
        data={data}
        dataKey="y"
        stroke="#8884d8"
        dot={false}
      />
    </ComposedChart>
  );
}


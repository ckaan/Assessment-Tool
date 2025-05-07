// src/ui/dashboard/CategoryChart.jsx
import { BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar } from 'recharts';

export default function CategoryChart({ name, point }) {
  const data = [
    { axis: 'X', value: point.x },
    { axis: 'Y', value: point.y },
  ];

  return (
    <BarChart width={300} height={200} data={data} margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="axis" />
      <YAxis domain={[1, 5]} />
      <Tooltip />
      <Bar dataKey="value" fill="#82ca9d" />
    </BarChart>
  );
}

